import { ExternalLink, MessageSquarePlus, Star } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CustomerReview } from '../types';

interface ReviewsSectionProps {
  reviews: CustomerReview[];
  googleReviewsUrl: string;
  onAddReview: (review: Omit<CustomerReview, 'id' | 'dateLabel'>) => void;
  onOpenStoreEditor: () => void;
}

export function ReviewsSection({
  reviews,
  googleReviewsUrl,
  onAddReview,
  onOpenStoreEditor,
}: ReviewsSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    onAddReview({
      author: author.trim(),
      rating,
      comment: comment.trim(),
      source: 'Cliente Verificado',
    });
    setAuthor('');
    setRating(5);
    setComment('');
    setShowForm(false);
  };

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <section
      id="avaliacoes"
      className="border-b border-white/10 bg-[#151515] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FFBF3F]">
              Prova Social Real
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F5F5F5] sm:text-4xl [text-wrap:balance]">
              QUEM EXPERIMENTA, APROVA!
            </h2>
            {averageRating && (
              <p className="mt-2 flex items-center gap-2 text-sm text-[#D4D4D4]">
                <Star className="h-4 w-4 fill-[#FFBF3F] text-[#FFBF3F]" aria-hidden="true" />
                <span className="tabular-nums font-bold text-[#F5F5F5]">{averageRating}</span>
                <span>·</span>
                <span className="tabular-nums">{reviews.length} avaliação(ões) autorizada(s)</span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {googleReviewsUrl.trim() && (
              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-[#1A1A1A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#FFBF3F] hover:text-[#FFBF3F]"
              >
                <span>Ver no Google</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#FFBF3F]/60 bg-[#FFBF3F]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FFBF3F] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FFBF3F] hover:text-[#111111] cursor-pointer"
            >
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              <span>{showForm ? 'Cancelar' : 'Deixar Avaliação Real'}</span>
            </button>
          </div>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-xl border border-white/15 bg-[#1A1A1A] p-6"
          >
            <h3 className="font-display text-xl font-bold uppercase text-[#F5F5F5]">
              Registrar Avaliação Autorizada
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="review-author"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B8]"
                >
                  Seu nome ou identificação autorizada
                </label>
                <input
                  id="review-author"
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Ex.: Mariana S."
                  className="mt-1.5 h-11 w-full rounded-lg border border-white/15 bg-[#111111] px-3.5 text-sm text-[#F5F5F5] focus:border-[#FFBF3F] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B8]">
                  Nota em estrelas
                </span>
                <div className="mt-2 flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setRating(starValue)}
                      aria-label={`${starValue} estrela${starValue > 1 ? 's' : ''}`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`h-6 w-6 transition-colors ${
                          starValue <= rating
                            ? 'fill-[#FFBF3F] text-[#FFBF3F]'
                            : 'text-[#525252]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="review-comment"
                className="block text-xs font-semibold uppercase tracking-wider text-[#B8B8B8]"
              >
                Comentário sobre o pedido
              </label>
              <textarea
                id="review-comment"
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Conte como foi sua experiência com a DR-BURGUERS..."
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#111111] p-3.5 text-sm text-[#F5F5F5] focus:border-[#FFBF3F] focus:outline-none"
              />
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center rounded-lg bg-[#E6392F] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#CC2D24] cursor-pointer"
              >
                Publicar Avaliação
              </button>
            </div>
          </form>
        )}

        {reviews.length === 0 ? (
          <div className="mt-10 rounded-xl border border-white/10 bg-[#1A1A1A] p-8 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-display text-2xl font-bold uppercase text-[#F5F5F5]">
                  Avaliações Reais e Transparentes
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B3B3B3]">
                  A DR-BURGUERS não exibe depoimentos inventados. Conecte o link oficial das avaliações do Google no Editor da Loja ou registre avaliações reais autorizadas pelos seus clientes.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenStoreEditor}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F5F5F5] whitespace-nowrap shrink-0 hover:border-[#FFBF3F] hover:text-[#FFBF3F] cursor-pointer"
              >
                Conectar Link do Google
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#1A1A1A] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label={`Nota ${review.rating} de 5`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? 'fill-[#FFBF3F] text-[#FFBF3F]'
                              : 'text-[#404040]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#8E8E8E]">
                      {review.source} · {review.dateLabel}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#E0E0E0]">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <p className="mt-5 border-t border-white/10 pt-3 text-sm font-semibold text-[#F5F5F5]">
                  {review.author}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
