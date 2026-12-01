import { Minus, Plus, X } from "lucide-react";
import useOrderStore from "../store/useOrderStore";
import calculateMenuPrice from "../lib/calculateMenuPrice";

export default function CartCard({ menu }: { menu: OrderMenu }) {
  const handleDecreaseAmount = useOrderStore(
    (state) => state.handleDecreaseAmount,
  );
  const handleIncreaseAmount = useOrderStore(
    (state) => state.handleIncreaseAmount,
  );
  const handleRemoveMenu = useOrderStore((state) => state.handleRemoveMenu);
  const totalPrice = calculateMenuPrice(menu);

  return (
    <article className="border border-(--border) p-3 rounded-md flex items-center gap-5 relative">
      {/* 이미지 */}
      <div className="bg-(--bg)">
        <img
          src={menu.iconImg}
          alt={menu.title}
          className="w-40 aspect-square object-contain mx-auto"
        />
      </div>

      {/* 담은 메뉴 정보 */}
      <div className="flex-1">
        <h3 className="text-xl font-bold">{menu.title}</h3>
        <ul className="flex items-center gap-1 mt-3">
          {menu.selectedOpt.map((opt) => (
            <li className="text-xs text-(--text-disabled)">{opt.value}</li>
          ))}
        </ul>
      </div>
      <div className="flex justify-between items-center mt-3">
        <button
          type="button"
          className="border border-(--border) p-2 rounded-md"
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
          className="border border-(--border) p-2 rounded-md"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleIncreaseAmount(menu.id);
          }}>
          <Plus size={20} />
        </button>
      </div>
      <strong className="text-(--accent) text-lg font-bold">
        {totalPrice.toLocaleString("ko-KR")}원
      </strong>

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
