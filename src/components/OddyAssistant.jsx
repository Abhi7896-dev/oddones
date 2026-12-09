import React, { useState, useRef, useEffect } from 'react';
import { X, ArrowUpRight, Send, RotateCcw, Maximize2, Minimize2 } from 'lucide-react';
import { CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';
import { OddOneMonogram } from './BrandLogo';

const QUICK_PROMPTS = [
  { label: 'Winter fleece', query: 'What is best for winter cold?' },
  { label: 'Breathable silk', query: 'Show me breathable summer silk' },
  { label: 'Sizing & fit', query: 'How do sizing and measurements work?' },
  { label: 'Track order', query: 'How do I track my order delivery?' },
  { label: 'Rarest piece', query: 'What is your rarest piece?' },
];

const getTimeGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

/**
 * The Oddy — Conversational AI Concierge for ODD ON≡
 * Anchored at the bottom-right corner with natural, streaming dialogue.
 */
export default function OddyAssistant({
  products = [],
  onNavigate,
  onSelectProduct,
  onOpenCart,
  onOpenConcierge,
  currency = 'INR',
  isDossierOpen = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hi, I'm The Oddy. Ask me about any piece, colours, sizing, pieces left, upcoming drops, or order tracking.`,
    },
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const [streamingId, setStreamingId] = useState(null);
  const [lastTopicProduct, setLastTopicProduct] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking, isOpen, isExpanded]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === '.') {
        e.preventDefault();
        tactileAudio.playClick();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const formatPrice = (p) => {
    const curr = CURRENCIES[currency] || CURRENCIES.INR;
    const amount =
      currency === 'USD'
        ? p.price
        : currency === 'EUR'
        ? p.priceEur || Math.round(p.price * 0.92)
        : currency === 'GBP'
        ? p.priceGbp || Math.round(p.price * 0.78)
        : p.priceInr;
    return `${curr.symbol}${amount.toLocaleString(curr.locale)}`;
  };

  const buildConversationalReply = (rawQuery) => {
    const rawLower = rawQuery.toLowerCase().trim();
    const q = rawLower
      .replace(/^(hi|hello|hey|namaste|good morning|good afternoon|good evening|yo|hola)[,!.\s]*/i, '')
      .trim();

    // Pure greeting only (no question attached)
    if (!q) {
      return {
        text: `Hey! What are you looking for today — Originals, Specials, Upcoming drops, sizing, or tracking an order?`,
      };
    }

    if (q.includes('how are you') || q.includes('who are you')) {
      return {
        text: `I'm The Oddy — your ODD ON≡ guide. Tell me what piece, colour, size, or drop you're interested in and I'll pull it up for you.`,
      };
    }

    if (q.includes('thank') || q.includes('thanks')) {
      return {
        text: `Anytime. Let me know if you want to check another piece, colour, or size.`,
      };
    }

    // Current time check if explicitly asked
    if (/\b(what time|current time|time now)\b/.test(q)) {
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      return {
        text: `It's currently ${nowStr} in your local timezone. Looking for a specific piece or delivery window?`,
      };
    }

    // Score live products against query (name, colour, garmentType, fabric, category)
    const tokens = q.split(/[^a-z0-9]+/).filter((t) => t.length >= 3);
    const activeCatalog = products.filter((p) => p.isActive !== false);
    const scoredProducts = activeCatalog
      .map((p) => {
        let score = 0;
        const nameL = (p.name || '').toLowerCase();
        const subL = (p.subtitle || '').toLowerCase();
        const fabL = (p.fabric || '').toLowerCase();
        const typeL = (p.garmentType || '').toLowerCase();
        const catL = (p.category || '').toLowerCase();
        const swatchNames = (p.swatches || []).map((s) => (s.name || '').toLowerCase()).join(' ');

        if (nameL && q.includes(nameL)) score += 10;
        for (const t of tokens) {
          if (nameL.includes(t)) score += 4;
          if (swatchNames.includes(t)) score += 3;
          if (typeL === t || (t === 'tee' && typeL === 'tshirt') || (t === 'tshirts' && typeL === 'tshirt') || (t === 'hoodies' && typeL === 'hoodie') || (t === 'shirts' && typeL === 'shirt')) score += 3;
          if (catL === t) score += 2;
          if (fabL.includes(t) || subL.includes(t)) score += 1;
        }
        return { p, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    const matchedProduct = scoredProducts[0]?.p || null;

    if (matchedProduct && scoredProducts[0].score >= 3) {
      setLastTopicProduct(matchedProduct);
      const sizesList = (matchedProduct.sizes || []).map((s) => `${s.size.split(' (')[0]} (${s.stock ?? 0} left)`).join(', ');
      const coloursList = (matchedProduct.swatches || []).map((s) => s.name).join(', ');
      const priceText = matchedProduct.showPrice === false ? 'price TBA (Upcoming)' : formatPrice(matchedProduct);

      if (q.includes('stock') || q.includes('left') || q.includes('available')) {
        return {
          text: `${matchedProduct.name} currently has: ${sizesList || 'limited availability'}.${coloursList ? ` Colours: ${coloursList}.` : ''}`,
          action: { label: `Open ${matchedProduct.name}`, type: 'product', product: matchedProduct },
        };
      }

      if (q.includes('colour') || q.includes('color') || q.includes('finish')) {
        return {
          text: `${matchedProduct.name} is available in ${coloursList || 'signature finish'}. Click below to switch colours and preview each look.`,
          action: { label: `View ${matchedProduct.name}`, type: 'product', product: matchedProduct },
        };
      }

      return {
        text: `${matchedProduct.name} (${matchedProduct.category}) — ${priceText}. ${matchedProduct.fabric ? `Made from ${matchedProduct.fabric}. ` : ''}${coloursList ? `Colours: ${coloursList}.` : ''}`,
        action: { label: `Open ${matchedProduct.name}`, type: 'product', product: matchedProduct },
      };
    }

    // Follow-up about previously discussed product
    if (
      lastTopicProduct &&
      (q.includes('price') || q.includes('cost') || q.includes('how much') || q.includes('size') || q.includes('fabric') || q.includes('color') || q.includes('colour') || q.includes('left') || q.includes('stock'))
    ) {
      if (q.includes('price') || q.includes('cost') || q.includes('how much')) {
        return {
          text:
            lastTopicProduct.showPrice === false
              ? `${lastTopicProduct.name} is an upcoming release — pricing will be announced at launch.`
              : `${lastTopicProduct.name} is ${formatPrice(lastTopicProduct)}.`,
          action: { label: 'View piece', type: 'product', product: lastTopicProduct },
        };
      }
      if (q.includes('color') || q.includes('colour') || q.includes('finish')) {
        const finishes = (lastTopicProduct.swatches || []).map((s) => s.name).join(', ');
        return {
          text: finishes
            ? `${lastTopicProduct.name} comes in ${finishes}.`
            : `${lastTopicProduct.name} comes in its signature finish.`,
          action: { label: 'View colours', type: 'product', product: lastTopicProduct },
        };
      }
      if (q.includes('left') || q.includes('stock')) {
        const sizesList = (lastTopicProduct.sizes || []).map((s) => `${s.size.split(' (')[0]}: ${s.stock ?? 0} left`).join(' · ');
        return {
          text: `${lastTopicProduct.name} stock — ${sizesList || 'check product page'}.`,
          action: { label: 'View piece', type: 'product', product: lastTopicProduct },
        };
      }
      return {
        text: `${lastTopicProduct.name} uses ${(lastTopicProduct.fabric || 'signature house textile').toLowerCase()}${lastTopicProduct.cut ? ` with a ${lastTopicProduct.cut.toLowerCase()}` : ''}.`,
        action: { label: 'View piece', type: 'product', product: lastTopicProduct },
      };
    }

    // Upcoming / Notify Me / Coming Soon / Drop timing
    if (q.includes('upcoming') || q.includes('coming soon') || q.includes('notify') || q.includes('next drop') || q.includes('when')) {
      const upcomingList = activeCatalog.filter((p) => p.category === 'upcoming');
      if (upcomingList.length > 0) {
        setLastTopicProduct(upcomingList[0]);
        return {
          text: `We have ${upcomingList.length} upcoming ${upcomingList.length === 1 ? 'piece' : 'pieces'} in Coming Soon (${upcomingList.map((u) => u.name).join(', ')}). Open any piece and tap "Notify Me" to get alerted on drop.`,
          action: { label: 'View Coming Soon', type: 'nav', view: 'coming-soon' },
        };
      }
      return {
        text: `Check our Coming Soon page for upcoming releases and tap "Notify Me" on any piece for launch alerts.`,
        action: { label: 'View Coming Soon', type: 'nav', view: 'coming-soon' },
      };
    }

    // Show Interest / Specials / Originals browsing intent
    if (q.includes('interest') || q.includes('special') || q.includes('reserve') || q.includes('request')) {
      const specialsList = activeCatalog.filter((p) => p.category === 'specials');
      return {
        text: `Specials are limited-run pieces (${specialsList.length} currently listed). Open any Specials piece and click "Show Interest" to request priority allocation — no payment needed upfront.`,
        action: { label: 'Browse Specials', type: 'nav', view: 'collection', category: 'specials' },
      };
    }

    if (q.includes('original') || q.includes('tee') || q.includes('tshirt') || q.includes('t-shirt') || q.includes('shirt') || q.includes('hoodie')) {
      const targetCat = q.includes('original') ? 'originals' : 'all';
      return {
        text: `You can browse our live ${targetCat === 'originals' ? 'Originals' : 'Specials & Originals'} collection, switch colours directly on each card, and check exact pieces left per size.`,
        action: { label: targetCat === 'originals' ? 'Browse Originals' : 'Browse Collection', type: 'nav', view: 'collection', category: targetCat },
      };
    }

    // Weather / warmth / occasion styling advice
    if (q.includes('winter') || q.includes('cold') || q.includes('warm') || q.includes('heavy')) {
      const warmPiece = products[0];
      if (!warmPiece) {
        return { text: 'Browse our Specials line for heavyweight brushed fleece silhouettes.' };
      }
      setLastTopicProduct(warmPiece);
      return {
        text: `For colder weather, our heavyweight brushed fleece pieces hold warmth remarkably well without feeling stiff. ${warmPiece.name} (${formatPrice(warmPiece)}) is one of the warmest silhouettes we make.`,
        action: { label: `See ${warmPiece.name}`, type: 'product', product: warmPiece },
      };
    }

    if (q.includes('summer') || q.includes('light') || q.includes('breathable') || q.includes('hot')) {
      const silkPiece = products.find((p) => p.fabric?.toLowerCase().includes('silk')) || products[1] || products[0];
      if (!silkPiece) {
        return { text: 'Browse our Originals line for breathable raw silk and Suvin cotton pieces.' };
      }
      setLastTopicProduct(silkPiece);
      return {
        text: `Unwashed mulberry silk and organic Suvin cotton breathe best in warm weather. ${silkPiece.name} (${formatPrice(silkPiece)}) drapes lightly and stays cool against the skin.`,
        action: { label: `See ${silkPiece.name}`, type: 'product', product: silkPiece },
      };
    }

    // Price / budget queries
    if (q.includes('cheapest') || q.includes('affordable') || q.includes('lowest') || q.includes('budget')) {
      const sorted = [...products].sort((a, b) => a.priceInr - b.priceInr);
      const entry = sorted[0];
      if (!entry) return { text: 'Check our Originals collection for entry pieces.' };
      setLastTopicProduct(entry);
      return {
        text: `Our most accessible piece is ${entry.name} at ${formatPrice(entry)}, made from ${entry.fabric.toLowerCase()}.`,
        action: { label: `View ${entry.name}`, type: 'product', product: entry },
      };
    }

    if (q.includes('expensive') || q.includes('rarest') || q.includes('best')) {
      const sorted = [...products].sort((a, b) => b.priceInr - a.priceInr);
      const top = sorted[0];
      if (!top) return { text: 'Check our Specials collection for limited editions.' };
      setLastTopicProduct(top);
      return {
        text: `Our rarest piece is ${top.name} at ${formatPrice(top)}, made in very small numbers from ${top.fabric.toLowerCase()}.`,
        action: { label: `View ${top.name}`, type: 'product', product: top },
      };
    }

    // Sizing / measurements
    if (q.includes('size') || q.includes('fit') || q.includes('measure') || q.includes('chest') || q.includes('inch') || q.includes('cm')) {
      return {
        text: `Pieces are cut in Size I (38–40" chest), Size II (42–44"), Size III (46–48"), or Custom Fit. You can switch between inches, centimeters, millimeters, and feet/inches anywhere measurements appear, or contact support if you'd like sizing help.`,
        action: { label: 'Contact support', type: 'concierge' },
      };
    }

    // Shipping / tracking / delivery
    if (q.includes('track') || q.includes('order') || q.includes('deliver') || q.includes('ship') || q.includes('courier') || q.includes('days')) {
      return {
        text: `Orders ship insured with tracked delivery, typically arriving within 2 to 4 business days across India. If you have an order ID, you can check its live status anytime.`,
        action: { label: 'Check order status', type: 'nav', view: 'tracking' },
      };
    }

    // Bag / cart
    if (q.includes('cart') || q.includes('bag') || q.includes('checkout') || q.includes('buy')) {
      return {
        text: `Your selected pieces are saved in your Shopping Bag whenever you're ready to review or place your order.`,
        action: { label: 'Open Bag', type: 'cart' },
      };
    }

    // Origin / brand story
    if (q.includes('india') || q.includes('where') || q.includes('made') || q.includes('fabric') || q.includes('story') || q.includes('about')) {
      return {
        text: `Everything is designed in India using heavyweight combed cotton, brushed fleece, and natural weaves—built for clean cuts and lasting wear without mass production.`,
        action: { label: 'Read our story', type: 'nav', view: 'maison' },
      };
    }

    // Conversational fallback
    return {
      text: `I'm here to help with anything you need—whether you're looking for fabric advice, sizing guidance, checking on a delivery, or finding a particular silhouette. What are you in the mood for?`,
    };
  };

  const streamAssistantMessage = (replyObj) => {
    const msgId = `a-${Date.now()}`;
    const words = replyObj.text.split(' ');
    setStreamingId(msgId);
    setMessages((prev) => [
      ...prev,
      { id: msgId, role: 'assistant', text: '', action: replyObj.action },
    ]);

    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      const partial = words.slice(0, idx).join(' ');
      setMessages((prev) =>
        prev.map((m) => (m.id === msgId ? { ...m, text: partial } : m))
      );
      if (idx >= words.length) {
        clearInterval(interval);
        setStreamingId(null);
        setTimeout(() => inputRef.current?.focus(), 60);
      }
    }, 28);
  };

  const submitQuery = (queryText) => {
    const trimmed = queryText.trim();
    if (!trimmed || isThinking || streamingId) return;

    tactileAudio.playClick();
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
    ]);
    setInput('');
    setIsThinking(true);

    setTimeout(() => {
      const reply = buildConversationalReply(trimmed);
      setIsThinking(false);
      streamAssistantMessage(reply);
    }, 420);
  };

  const sendMessage = (e) => {
    e?.preventDefault();
    submitQuery(input);
  };

  const handleAction = (act) => {
    tactileAudio.playClick();
    if (act.type === 'nav') {
      onNavigate?.(act.view, act.categoryId);
    } else if (act.type === 'product' && act.product) {
      onSelectProduct?.(act.product);
    } else if (act.type === 'cart') {
      onOpenCart?.();
    } else if (act.type === 'concierge') {
      onOpenConcierge?.();
    }
  };

  const canSend = input.trim().length > 0 && !isThinking && !streamingId;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px] sm:hidden animate-fadeIn"
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed right-3 sm:right-7 z-50 sm:z-40 flex flex-col items-end gap-2.5 transition-all duration-300 ${
          isDossierOpen ? 'bottom-[78px] sm:bottom-7' : 'bottom-4 sm:bottom-7'
        }`}
      >
        {/* Modern Editorial Chat Panel (Bottom Sheet on Mobile, Floating Window on Desktop) */}
        {isOpen && (
          <div
            className={`odd-oddy-panel fixed inset-x-0 bottom-0 z-50 sm:static sm:z-auto bg-[#FAF9F6] border-t sm:border border-[#111111]/12 rounded-t-2xl sm:rounded-2xl shadow-[0_-12px_44px_rgba(17,17,17,0.16)] sm:shadow-[0_24px_70px_rgba(17,17,17,0.18)] flex flex-col animate-modal-slide overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pb-[env(safe-area-inset-bottom)] sm:pb-0 ${
              isExpanded
                ? 'w-full sm:w-[480px] h-[72dvh] max-h-[560px] sm:h-[600px] sm:max-h-[82dvh]'
                : 'w-full sm:w-[390px] h-[68dvh] max-h-[520px] sm:h-[510px] sm:max-h-[76dvh]'
            }`}
          >
            {/* Mobile Sheet Handle */}
            <div className="sm:hidden w-full pt-2.5 pb-1 bg-white flex justify-center shrink-0">
              <span className="w-9 h-1 rounded-full bg-[#111111]/15" />
            </div>
          {/* Clean Header */}
          <div className="px-5 py-3.5 border-b border-[#111111]/8 bg-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-[#111111]/12 bg-[#FAF9F6] flex items-center justify-center">
                <OddOneMonogram className="w-4 h-4" tone="dark" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-display-luxury text-sm font-semibold tracking-tight text-[#111111]">
                    The Oddy
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-luxury text-[8.5px] uppercase tracking-[0.16em] text-emerald-700 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    Online
                  </span>
                </div>
                <span className="text-[11px] text-[#787873]">
                  Sizing, pieces &amp; order help
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setIsExpanded((prev) => !prev);
                }}
                className="hidden sm:inline-flex p-2 rounded-full text-[#787873] hover:text-[#111111] hover:bg-[#111111]/5 transition-colors cursor-pointer"
                title={isExpanded ? 'Compact view' : 'Expand view'}
              >
                {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              </button>
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setLastTopicProduct(null);
                  setMessages([
                    {
                      id: 'welcome',
                      role: 'assistant',
                      text: `Hi, I'm The Oddy. Ask me about any piece, colours, sizing, pieces left, upcoming drops, or order tracking.`,
                    },
                  ]);
                }}
                className="p-2 rounded-full text-[#787873] hover:text-[#111111] hover:bg-[#111111]/5 transition-colors cursor-pointer"
                title="New conversation"
              >
                <RotateCcw size={14} />
              </button>
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setIsOpen(false);
                }}
                className="p-2 rounded-full text-[#787873] hover:text-[#111111] hover:bg-[#111111]/5 transition-colors cursor-pointer"
                title="Close (Esc)"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Conversation Thread */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#FAF9F6]"
          >
            {messages.map((msg) => {
              const isStreaming = streamingId === msg.id;
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed ${
                      isUser
                        ? 'bg-[#111111] text-white rounded-br-sm'
                        : 'bg-white text-[#111111] border border-[#111111]/10 rounded-bl-sm shadow-[0_2px_10px_rgba(17,17,17,0.04)]'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">
                      {msg.text}
                      {isStreaming && (
                        <span className="inline-block w-[1.5px] h-[14px] bg-[#111111] ml-1 align-middle animate-pulse" />
                      )}
                    </p>

                    {/* Rich Inline Garment Preview Card */}
                    {msg.action?.type === 'product' && msg.action?.product && !isStreaming && (
                      <button
                        onClick={() => handleAction(msg.action)}
                        className="mt-2.5 w-full text-left group rounded-xl border border-[#111111]/12 hover:border-[#111111] bg-[#FAF9F6] p-2 flex items-center gap-3 transition-all duration-200 cursor-pointer"
                      >
                        <div className="w-11 h-14 shrink-0 overflow-hidden rounded-lg border border-[#111111]/10 bg-[#EFECE6]">
                          <img
                            src={msg.action.product.primaryImage}
                            alt={msg.action.product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-mono-luxury text-[8.5px] uppercase tracking-[0.16em] text-[#787873] block truncate">
                            {msg.action.product.edition}
                          </span>
                          <p className="font-display-luxury text-[13.5px] text-[#111111] font-medium truncate">
                            {msg.action.product.name}
                          </p>
                          <div className="flex items-center justify-between mt-0.5">
                            {msg.action.product.showPrice !== false ? (
                              <span className="font-mono-luxury text-[10.5px] text-[#111111]">
                                {formatPrice(msg.action.product)}
                              </span>
                            ) : (
                              <span className="font-mono-luxury text-[9.5px] uppercase text-[#787873]">
                                Upcoming
                              </span>
                            )}
                            <span className="font-mono-luxury text-[8.5px] uppercase tracking-[0.14em] text-[#787873] group-hover:text-[#111111] inline-flex items-center gap-1 transition-colors">
                              View <ArrowUpRight size={10} />
                            </span>
                          </div>
                        </div>
                      </button>
                    )}

                    {/* Standard Action Pill */}
                    {msg.action && msg.action.type !== 'product' && !isStreaming && (
                      <div className="pt-2.5">
                        <button
                          onClick={() => handleAction(msg.action)}
                          className="rounded-full font-mono-luxury text-[9.5px] uppercase tracking-[0.14em] text-[#111111] border border-[#111111]/20 hover:border-[#111111] hover:bg-[#111111] hover:text-white px-3 py-1.5 inline-flex items-center gap-1.5 transition-all cursor-pointer"
                        >
                          <span>{msg.action.label}</span>
                          <ArrowUpRight size={10} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isThinking && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm px-4 py-2.5 bg-white border border-[#111111]/10 text-xs text-[#787873]">
                  Thinking<span className="animate-pulse">...</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick-Inquiry Pill Chips */}
          {!isThinking && !streamingId && (
            <div className="px-4 py-2 border-t border-[#111111]/8 bg-white/70 flex items-center gap-1.5 overflow-x-auto shrink-0">
              {(lastTopicProduct
                ? [
                    { label: 'Price', query: 'What is the price?' },
                    { label: 'Colours', query: 'What colours or finishes does it come in?' },
                    { label: 'Pieces left', query: 'How many pieces are left?' },
                    { label: 'Sizing', query: 'How do sizing and measurements work?' },
                  ]
                : QUICK_PROMPTS
              ).map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => submitQuery(chip.query)}
                  className="shrink-0 rounded-full font-mono-luxury text-[9px] uppercase tracking-[0.12em] text-[#4A4A48] hover:text-[#111111] border border-[#111111]/15 hover:border-[#111111] bg-white px-3 py-1 transition-colors cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          )}

          {/* Clean Chat Input Bar */}
          <form
            onSubmit={sendMessage}
            className="px-4 py-3 border-t border-[#111111]/8 bg-white shrink-0"
          >
            <div className="flex items-end gap-2 bg-[#FAF9F6] border border-[#111111]/15 focus-within:border-[#111111] rounded-2xl px-3.5 py-2 transition-colors">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    if (canSend) sendMessage(e);
                  }
                }}
                placeholder="Ask anything about pieces, colours, sizing..."
                className="flex-1 resize-none bg-transparent py-1 text-[13.5px] leading-snug text-[#111111] placeholder:text-[#8A8A85] focus:outline-none max-h-24"
              />
              <button
                type="submit"
                disabled={!canSend}
                className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-all ${
                  canSend
                    ? 'bg-[#111111] text-white hover:bg-[#2B2B29] cursor-pointer'
                    : 'bg-[#E6E5E2] text-[#9A9A94] cursor-not-allowed'
                }`}
                aria-label="Send inquiry"
              >
                <Send size={13} />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Sleek Rounded Pill Trigger (compact circular icon on mobile, full pill on desktop) */}
      <button
        onClick={() => {
          tactileAudio.playClick();
          setIsOpen((prev) => !prev);
        }}
        className={`odd-oddy-trigger group relative rounded-full bg-white/95 backdrop-blur-md border w-11 h-11 justify-center p-0 sm:w-auto sm:h-auto sm:px-4 sm:py-2.5 shadow-[0_10px_28px_rgba(17,17,17,0.14)] items-center sm:gap-2.5 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${
          isOpen
            ? 'hidden sm:flex border-[#111111] bg-[#FAF9F6]'
            : 'flex border-[#111111]/20 hover:border-[#111111]/60'
        }`}
        aria-label="Toggle The Oddy"
      >
        <div className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-[#111111] flex items-center justify-center shrink-0">
          <OddOneMonogram className="w-3.5 h-3.5" tone="light" />
        </div>
        <div className="hidden sm:flex flex-col items-start leading-none pr-1">
          <span className="font-display-luxury text-xs font-semibold tracking-wide text-[#111111]">
            The Oddy
          </span>
          <span className="text-[10px] text-[#787873] mt-0.5">
            {isOpen ? 'Close · Esc' : 'Ask me anything'}
          </span>
        </div>
      </button>
    </div>
    </>
  );
}
