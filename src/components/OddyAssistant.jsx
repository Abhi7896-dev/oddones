import React, { useState, useRef, useEffect } from 'react';
import { X, ArrowUpRight, Send, RotateCcw, Maximize2, Minimize2 } from 'lucide-react';
import { PRODUCTS, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';
import { OddOneMonogram } from './BrandLogo';

const QUICK_PROMPTS = [
  { label: 'Winter pashmina', query: 'What is best for winter cold?' },
  { label: 'Breathable silk', query: 'Show me breathable summer silk' },
  { label: 'Sizing & fit', query: 'How do sizing and measurements work?' },
  { label: 'Track order', query: 'How do I track my order delivery?' },
  { label: 'Rarest piece', query: 'What is your rarest commission?' },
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
  onNavigate,
  onSelectProduct,
  onOpenCart,
  onOpenConcierge,
  currency = 'INR',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text: `${getTimeGreeting()}. I'm The Oddy. How may I help you today?`,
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
    const q = rawQuery.toLowerCase().trim();

    // Greetings & pleasantries
    if (/^(hi|hello|hey|namaste|good morning|good afternoon|good evening)\b/.test(q)) {
      return {
        text: `${getTimeGreeting()}. Looking for something specific today, or just browsing the collection?`,
      };
    }

    if (q.includes('how are you') || q.includes('who are you')) {
      return {
        text: `Doing well, thank you. I'm here to help you with anything on the platform—from choosing a fabric or checking a fit to tracking an order.`,
      };
    }

    if (q.includes('thank') || q.includes('thanks')) {
      return {
        text: `Of course. Let me know if anything else comes to mind.`,
      };
    }

    // Specific product lookup
    const matchedProduct = PRODUCTS.find((p) => {
      const words = p.name.toLowerCase().replace('the ', '').split(' ');
      return (
        q.includes(p.name.toLowerCase()) ||
        words.some((w) => w.length > 4 && q.includes(w))
      );
    });

    if (matchedProduct) {
      setLastTopicProduct(matchedProduct);
      const sizes = matchedProduct.sizes?.map((s) => s.size.split(' (')[0]).join(', ');
      return {
        text: `${matchedProduct.name} is cut from ${matchedProduct.fabric.toLowerCase()}, weighing ${matchedProduct.weight}. It's priced at ${formatPrice(matchedProduct)} and currently available in ${sizes}. Would you like to take a closer look at it?`,
        action: { label: `Open ${matchedProduct.name}`, type: 'product', product: matchedProduct },
      };
    }

    // Follow-up about previously discussed product
    if (
      lastTopicProduct &&
      (q.includes('price') || q.includes('cost') || q.includes('how much') || q.includes('size') || q.includes('fabric') || q.includes('color') || q.includes('colour'))
    ) {
      if (q.includes('price') || q.includes('cost') || q.includes('how much')) {
        return {
          text: `${lastTopicProduct.name} is ${formatPrice(lastTopicProduct)}.`,
          action: { label: 'View piece', type: 'product', product: lastTopicProduct },
        };
      }
      if (q.includes('color') || q.includes('colour') || q.includes('finish')) {
        const finishes = lastTopicProduct.swatches?.map((s) => s.name).join(', ');
        return {
          text: `It comes in ${finishes}.`,
        };
      }
      return {
        text: `${lastTopicProduct.name} uses ${lastTopicProduct.fabric.toLowerCase()} from ${lastTopicProduct.mill}, with a ${lastTopicProduct.cut.toLowerCase()}.`,
      };
    }

    // Weather / warmth / occasion styling advice
    if (q.includes('winter') || q.includes('cold') || q.includes('warm') || q.includes('heavy')) {
      const warmPiece = PRODUCTS[0];
      setLastTopicProduct(warmPiece);
      return {
        text: `For colder weather, our double-faced Kashmiri pashmina pieces hold warmth remarkably well without feeling stiff. ${warmPiece.name} (${formatPrice(warmPiece)}) is one of the warmest silhouettes we make.`,
        action: { label: `See ${warmPiece.name}`, type: 'product', product: warmPiece },
      };
    }

    if (q.includes('summer') || q.includes('light') || q.includes('breathable') || q.includes('hot')) {
      const silkPiece = PRODUCTS.find((p) => p.fabric.toLowerCase().includes('silk')) || PRODUCTS[1];
      setLastTopicProduct(silkPiece);
      return {
        text: `Unwashed mulberry silk and organic Suvin cotton breathe best in warm weather. ${silkPiece.name} (${formatPrice(silkPiece)}) drapes lightly and stays cool against the skin.`,
        action: { label: `See ${silkPiece.name}`, type: 'product', product: silkPiece },
      };
    }

    // Price / budget queries
    if (q.includes('cheapest') || q.includes('affordable') || q.includes('lowest') || q.includes('budget')) {
      const sorted = [...PRODUCTS].sort((a, b) => a.priceInr - b.priceInr);
      const entry = sorted[0];
      setLastTopicProduct(entry);
      return {
        text: `Our most accessible piece is ${entry.name} at ${formatPrice(entry)}, made from ${entry.fabric.toLowerCase()}.`,
        action: { label: `View ${entry.name}`, type: 'product', product: entry },
      };
    }

    if (q.includes('expensive') || q.includes('rarest') || q.includes('best')) {
      const sorted = [...PRODUCTS].sort((a, b) => b.priceInr - a.priceInr);
      const top = sorted[0];
      setLastTopicProduct(top);
      return {
        text: `Our rarest commission is ${top.name} at ${formatPrice(top)}, crafted in very small numbers from ${top.fabric.toLowerCase()}.`,
        action: { label: `View ${top.name}`, type: 'product', product: top },
      };
    }

    // Sizing / measurements
    if (q.includes('size') || q.includes('fit') || q.includes('measure') || q.includes('chest') || q.includes('inch') || q.includes('cm')) {
      return {
        text: `Pieces are cut in Size I (38–40" chest), Size II (42–44"), Size III (46–48"), or Bespoke. You can switch between inches, centimeters, millimeters, and feet/inches anywhere measurements appear, or request a tailor fitting if you'd like exact adjustments.`,
        action: { label: 'Arrange a fitting', type: 'concierge' },
      };
    }

    // Shipping / tracking / delivery
    if (q.includes('track') || q.includes('order') || q.includes('deliver') || q.includes('ship') || q.includes('courier') || q.includes('days')) {
      return {
        text: `Orders ship insured via Blue Dart Apex inside an engraved Himalayan cedar chest, typically arriving within 2 to 4 business days across India. If you have an order ID, you can check its live route checkpoints anytime.`,
        action: { label: 'Check order status', type: 'nav', view: 'tracking' },
      };
    }

    // Bag / cart
    if (q.includes('cart') || q.includes('bag') || q.includes('checkout') || q.includes('buy')) {
      return {
        text: `Your selected pieces are saved in the Allocation Ledger whenever you're ready to review or place your order.`,
        action: { label: 'Open Ledger', type: 'cart' },
      };
    }

    // Origin / brand story
    if (q.includes('india') || q.includes('where') || q.includes('made') || q.includes('fabric') || q.includes('story') || q.includes('about')) {
      return {
        text: `Everything is crafted in India using natural fibers—Kashmiri pashmina from Pampore and Srinagar, raw silk from Varanasi and Chanderi, and organic Suvin cotton from Coimbatore. We don't use synthetics or mass-produce runs.`,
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
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 flex flex-col items-end gap-3.5">
      {/* Architectural Editorial Transcript Folio (Outline View) */}
      {isOpen && (
        <div
          className={`relative bg-[#FAF9F6]/95 backdrop-blur-xl border border-[#111111] shadow-[0_32px_90px_rgba(17,17,17,0.16)] flex flex-col animate-modal-slide overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isExpanded
              ? 'w-[calc(100vw-3rem)] sm:w-[520px] h-[620px] max-h-[82vh]'
              : 'w-[calc(100vw-3rem)] sm:w-[420px] h-[520px] max-h-[76vh]'
          }`}
        >
          {/* Architectural Inner Hairline Frame & Corner Registration Ticks */}
          <div className="pointer-events-none absolute inset-[5px] border border-[#111111]/10 z-10" />
          <span className="pointer-events-none absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#111111] z-20" />
          <span className="pointer-events-none absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#111111] z-20" />
          <span className="pointer-events-none absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#111111] z-20" />
          <span className="pointer-events-none absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#111111] z-20" />

          {/* Folio Top Margin */}
          <div className="px-6 py-3.5 border-b border-[#111111]/12 bg-white/80 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative p-1.5 border border-[#111111]/15 bg-[#FAF9F6]">
                <OddOneMonogram className="w-4 h-4" tone="dark" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-crest-luxury text-[11px] tracking-[0.3em] uppercase text-[#111111] font-semibold">
                    The Oddy
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-luxury text-[8.5px] uppercase tracking-[0.2em] text-[#787873]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#111111] opacity-30" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#111111]" />
                    </span>
                    Live
                  </span>
                </div>
                <span className="font-mono-luxury text-[8px] tracking-[0.22em] uppercase text-[#8A8A85]">
                  Atelier Concierge · Folio
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setIsExpanded((prev) => !prev);
                }}
                className="hidden sm:inline-flex p-1.5 text-[#787873] hover:text-[#111111] hover:bg-[#111111]/5 transition-colors"
                title={isExpanded ? 'Compact view' : 'Expand folio'}
              >
                {isExpanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
              </button>
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setLastTopicProduct(null);
                  setMessages([
                    {
                      id: 'welcome',
                      role: 'assistant',
                      text: `${getTimeGreeting()}. I'm The Oddy. How may I help you today?`,
                    },
                  ]);
                }}
                className="p-1.5 text-[#787873] hover:text-[#111111] hover:bg-[#111111]/5 transition-colors"
                title="New transcript"
              >
                <RotateCcw size={13} />
              </button>
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setIsOpen(false);
                }}
                className="p-1.5 text-[#787873] hover:text-[#111111] hover:bg-[#111111]/5 transition-colors"
                title="Close (Esc)"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Typeset Salon Transcript (Architectural Outline Entries) */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-5 py-5 space-y-4 bg-[#FAF9F6]/40"
          >
            {messages.map((msg, idx) => {
              const entryNum = String(idx + 1).padStart(2, '0');
              const isStreaming = streamingId === msg.id;
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`relative p-3.5 transition-colors ${
                    isUser
                      ? 'ml-6 bg-[#FAF9F6] border border-[#111111]/12 border-r-[2px] border-r-[#787873] text-right'
                      : 'mr-3 bg-white border border-[#111111]/18 border-l-[2px] border-l-[#111111] text-left shadow-[0_2px_12px_rgba(17,17,17,0.03)]'
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 font-mono-luxury text-[8px] tracking-[0.26em] uppercase text-[#8A8A85] mb-1.5 ${
                      isUser ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <span>{entryNum}</span>
                    <span className="text-[#D4D3CE]">/</span>
                    <span className={isUser ? 'text-[#787873]' : 'text-[#111111] font-semibold'}>
                      {isUser ? 'YOU' : 'THE ODDY'}
                    </span>
                  </div>

                  <p
                    className={`font-serif-luxury text-[15.5px] leading-relaxed whitespace-pre-wrap ${
                      isUser ? 'italic text-[#4A4A48]' : 'text-[#111111]'
                    }`}
                  >
                    {msg.text}
                    {isStreaming && (
                      <span className="inline-block w-[1.5px] h-[14px] bg-[#111111] ml-1 align-middle animate-pulse" />
                    )}
                  </p>

                  {/* Rich Inline Garment Preview Card when referencing a piece */}
                  {msg.action?.type === 'product' && msg.action?.product && !isStreaming && (
                    <button
                      onClick={() => handleAction(msg.action)}
                      className="mt-3 w-full text-left group border border-[#111111]/18 hover:border-[#111111] bg-[#FAF9F6] p-2.5 flex items-center gap-3 transition-all duration-200"
                    >
                      <div className="w-12 h-14 shrink-0 overflow-hidden border border-[#111111]/10 bg-[#EFECE6]">
                        <img
                          src={msg.action.product.primaryImage}
                          alt={msg.action.product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-mono-luxury text-[8px] uppercase tracking-[0.22em] text-[#787873] block truncate">
                          {msg.action.product.edition}
                        </span>
                        <p className="font-serif-luxury text-[14.5px] text-[#111111] font-medium truncate">
                          {msg.action.product.name}
                        </p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="font-mono-luxury text-[10px] text-[#111111]">
                            {formatPrice(msg.action.product)}
                          </span>
                          <span className="font-mono-luxury text-[8.5px] uppercase tracking-[0.18em] text-[#787873] group-hover:text-[#111111] inline-flex items-center gap-1 transition-colors">
                            Inspect <ArrowUpRight size={10} />
                          </span>
                        </div>
                      </div>
                    </button>
                  )}

                  {/* Standard Action Link (nav / cart / concierge) */}
                  {msg.action && msg.action.type !== 'product' && !isStreaming && (
                    <div className="pt-2">
                      <button
                        onClick={() => handleAction(msg.action)}
                        className="font-mono-luxury text-[9.5px] uppercase tracking-[0.18em] text-[#111111] border border-[#111111]/25 hover:border-[#111111] hover:bg-[#111111] hover:text-white px-2.5 py-1 inline-flex items-center gap-1.5 transition-all"
                      >
                        <span>{msg.action.label}</span>
                        <ArrowUpRight size={10} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {isThinking && (
              <div className="mr-3 p-3.5 bg-white border border-[#111111]/12 border-l-[2px] border-l-[#D4D3CE] space-y-1">
                <span className="font-mono-luxury text-[8px] tracking-[0.26em] uppercase text-[#8A8A85] block">
                  THE ODDY
                </span>
                <p className="font-serif-luxury italic text-sm text-[#787873]">
                  Composing<span className="animate-pulse">...</span>
                </p>
              </div>
            )}
          </div>

          {/* Contextual & Quick-Inquiry Outline Chips (Available throughout conversation) */}
          {!isThinking && !streamingId && (
            <div className="px-5 py-2 border-t border-[#111111]/10 bg-[#FAF9F6] flex items-center gap-1.5 overflow-x-auto shrink-0">
              {(lastTopicProduct
                ? [
                    { label: 'Price', query: 'What is the price?' },
                    { label: 'Finishes', query: 'What colours or finishes does it come in?' },
                    { label: 'Fabric & mill', query: 'Tell me about the fabric and mill' },
                    { label: 'Sizing & fit', query: 'How do sizing and measurements work?' },
                  ]
                : QUICK_PROMPTS
              ).map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => submitQuery(chip.query)}
                  className="shrink-0 font-mono-luxury text-[8.5px] uppercase tracking-[0.16em] text-[#4A4A48] hover:text-[#111111] border border-[#111111]/15 hover:border-[#111111] bg-white px-2.5 py-1 transition-colors"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          )}

          {/* Architectural Outlined Chatbox Input */}
          <form
            onSubmit={sendMessage}
            className="px-5 py-3.5 border-t border-[#111111]/12 bg-[#FAF9F6] shrink-0"
          >
            <div className="group/box relative flex items-end gap-2.5 bg-white border border-[#111111]/20 focus-within:border-[#111111] px-3 py-2 transition-colors">
              {/* Subtle Corner Ticks on Chatbox */}
              <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-1.5 h-1.5 border-t border-l border-[#111111]/60 group-focus-within/box:border-[#111111]" />
              <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-1.5 h-1.5 border-b border-r border-[#111111]/60 group-focus-within/box:border-[#111111]" />

              <span className="font-mono-luxury text-xs text-[#8A8A85] select-none pb-1.5">≡</span>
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
                placeholder="Write your inquiry..."
                className="flex-1 resize-none bg-transparent py-1 font-serif-luxury text-[15px] leading-snug text-[#111111] placeholder:text-[#8A8A85] focus:outline-none max-h-24"
              />
              <button
                type="submit"
                disabled={!canSend}
                className={`font-crest-luxury text-[9.5px] tracking-[0.22em] uppercase shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 border transition-all ${
                  canSend
                    ? 'border-[#111111] bg-[#111111] text-white hover:bg-[#2B2B29] cursor-pointer'
                    : 'border-[#111111]/10 text-[#A8A8A2] bg-[#FAF9F6] cursor-not-allowed'
                }`}
                aria-label="Send inquiry"
              >
                <span>Ask</span>
                <Send size={10} />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Architectural Corner-Bracketed Sculptural Seal Trigger */}
      <button
        onClick={() => {
          tactileAudio.playClick();
          setIsOpen((prev) => !prev);
        }}
        className={`group relative bg-white/95 backdrop-blur-md border px-4 py-3 shadow-[0_14px_36px_rgba(17,17,17,0.10)] flex items-center gap-3 transition-all duration-300 hover:-translate-y-0.5 ${
          isOpen
            ? 'border-[#111111] bg-[#FAF9F6]'
            : 'border-[#111111]/20 hover:border-[#111111]/55'
        }`}
        aria-label="Toggle The Oddy"
      >
        {/* Architectural Corner Registration Brackets */}
        <span className="absolute -top-[1px] -left-[1px] w-2.5 h-2.5 border-t-[1.5px] border-l-[1.5px] border-[#111111] transition-all duration-300 group-hover:w-3.5 group-hover:h-3.5" />
        <span className="absolute -top-[1px] -right-[1px] w-2.5 h-2.5 border-t-[1.5px] border-r-[1.5px] border-[#111111] transition-all duration-300 group-hover:w-3.5 group-hover:h-3.5" />
        <span className="absolute -bottom-[1px] -left-[1px] w-2.5 h-2.5 border-b-[1.5px] border-l-[1.5px] border-[#111111] transition-all duration-300 group-hover:w-3.5 group-hover:h-3.5" />
        <span className="absolute -bottom-[1px] -right-[1px] w-2.5 h-2.5 border-b-[1.5px] border-r-[1.5px] border-[#111111] transition-all duration-300 group-hover:w-3.5 group-hover:h-3.5" />

        <OddOneMonogram className="w-5 h-5" tone="dark" />
        <div className="flex flex-col items-start leading-none">
          <div className="flex items-center gap-1.5">
            <span className="font-crest-luxury text-[10px] tracking-[0.28em] uppercase text-[#111111]">
              The Oddy
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#111111]/70" />
          </div>
          <span className="font-serif-luxury italic text-[11px] text-[#787873] mt-0.5">
            {isOpen ? 'Close · Esc' : 'Inquire · ⌘.'}
          </span>
        </div>
      </button>
    </div>
  );
}
