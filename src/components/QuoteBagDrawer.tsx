import React from 'react';
import { Trash2, X } from 'lucide-react';
import { COMPANY_INFO, ProductItem } from '../data/sangaoData';
import { EquinoxButton, MagneticIcon } from './WaverunInteractive';

interface QuoteBagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: ProductItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

export const QuoteBagDrawer: React.FC<QuoteBagDrawerProps> = ({
  open,
  onClose,
  items,
  onRemove,
  onClear,
}) => {
  if (!open) return null;

  const estimatedSubtotal = items.reduce((acc, item) => acc + (item.price ?? 0), 0);
  const hasCustomItems = items.some((item) => item.price === null);

  const buildWhatsAppMessage = () => {
    const lines = [
      'Olá equipe Sangão Redes! Montei esta lista no site e gostaria de um orçamento:',
      '',
      ...items.map((item, i) =>
        `${i + 1}. ${item.name} (${item.price !== null ? formatBRL(item.price) : 'Sob medida'})`
      ),
    ];
    return `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Lista de orçamento"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] bg-[#0B0B0E] text-white border-l border-white/15 h-full p-6 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-5 border-b border-white/15">
          <div>
            <h2 className="font-display font-bold uppercase text-2xl text-white">
              Lista de Orçamento ({items.length})
            </h2>
            <p className="text-xs text-white/55">Envie todos os itens juntos para a fábrica.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar lista de orçamento"
            className="w-10 h-10 border border-white/15 hover:border-white flex items-center justify-center cursor-pointer"
          >
            <MagneticIcon strength={7} scale={1.18}>
              <X className="w-5 h-5" />
            </MagneticIcon>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          {items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-white">Sua lista ainda está vazia.</p>
              <p className="mt-1.5 text-xs text-white/55">
                Clique no botão + em qualquer rede ou equipamento para montar o pedido da sua
                quadra ou arena.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/10">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex gap-3.5 items-center">
                  <div className="w-16 h-16 bg-[#18181D] shrink-0 overflow-hidden border border-white/10">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white line-clamp-2 leading-snug">
                      {item.name}
                    </p>
                    <p className="text-xs text-white/55 mt-1">
                      {item.price !== null ? formatBRL(item.price) : 'Sob consulta / sob medida'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remover ${item.name}`}
                    className="w-9 h-9 border border-white/10 hover:border-white/40 text-white/60 hover:text-white flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pt-4 border-t border-white/15">
          {items.length > 0 && (
            <div className="flex items-center justify-between text-sm mb-4">
              <span className="text-white/60">Referência dos itens tabelados</span>
              <span className="font-semibold text-white tabular-nums">
                {estimatedSubtotal > 0 ? formatBRL(estimatedSubtotal) : 'Sob consulta'}
                {hasCustomItems ? ' + sob medida' : ''}
              </span>
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            {items.length > 0 ? (
              <>
                <EquinoxButton
                  href={buildWhatsAppMessage()}
                  external
                  variant="solid-light"
                  className="w-full"
                >
                  Enviar lista no WhatsApp
                </EquinoxButton>
                <button
                  type="button"
                  onClick={onClear}
                  className="h-11 border border-white/25 hover:border-white text-xs font-mono-tech uppercase text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  Limpar lista
                </button>
              </>
            ) : (
              <EquinoxButton
                href={COMPANY_INFO.whatsappQuoteUrl}
                external
                variant="solid-light"
                className="w-full"
              >
                Falar direto com a fábrica
              </EquinoxButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
