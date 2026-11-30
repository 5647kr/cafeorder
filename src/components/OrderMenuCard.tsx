import { Minus, Plus, X } from "lucide-react";
import calculateMenuPrice from "../lib/calculateMenuPrice";
import useOrderStore from "../store/useOrderStore";

export default function OrderMenuCard({ menu }: { menu: OrderMenu }) {
  const totalPrice = calculateMenuPrice(menu);
  const handleIncreaseAmount = useOrderStore(
    (state) => state.handleIncreaseAmount,
  );
  const handleDecreaseAmount = useOrderStore(
    (state) => state.handleDecreaseAmount,
  );
  const handleRemoveMenu = useOrderStore((state) => state.handleRemoveMenu);

  return (
    <article className="bg-(--frame) p-3 rounded-md w-40 relative">
      {/* 이미지 */}
      <div className="bg-(--bg) p-3">
        <img src={menu.iconImg} alt={menu.title} className="w-10 aspect-square object-contain mx-auto" />
      </div>

      {/* 담은 메뉴 정보 */}
      <div className="py-3">
        <h3 className="font-bold">{menu.title}</h3>
        <ul className="flex items-center gap-1">
          {menu.selectedOpt.map((opt) => (
            <li className="text-xs text-(--text-disabled)">{opt.value}</li>
          ))}
        </ul>
        <strong className="text-(--accent) text-lg font-bold py-3">
          {totalPrice.toLocaleString("ko-KR")}원
        </strong>

        <div className="flex justify-between items-center mt-3">
          <button
            type="button"
            className="bg-(--secondary) p-2 rounded-md"
            disabled={menu.amount <= 1}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleDecreaseAmount(menu.id);
            }}>
            <Minus size={20} />
          </button>
          <p>{menu.amount}</p>
          <button
            type="button"
            className="bg-(--secondary) p-2 rounded-md"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleIncreaseAmount(menu.id);
            }}>
            <Plus size={20} />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="absolute top-3 right-3 text-(--text)"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleRemoveMenu(menu.id);
        }}>
        <X size={20} />
      </button>
    </article>
  );
}
