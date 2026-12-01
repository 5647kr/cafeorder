import { CircleChevronLeft } from "lucide-react";
import { Link } from "react-router";
import Header from "../../components/Header";
import useOrderStore from "../../store/useOrderStore";
import CartCard from "../../components/CartCard";

export default function Cart() {
  const order = useOrderStore((state) => state.order);
  return (
    <>
      <Header>
        <Link to="/menu" className="flex items-center gap-1">
          <CircleChevronLeft strokeWidth={1} />
          <span>메뉴 더 담기</span>
        </Link>
        <p>장바구니</p>
      </Header>

      <main>
        <section>
          {order.orderMenu.length === 0 && <div>담겨있는 메뉴가 없습니다</div>}

          {order.orderMenu.length > 0 && (
            <ul>
              {order.orderMenu.map((menu, index) => (
                <li key={index} className="mt-4">
                  <CartCard menu={menu} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
