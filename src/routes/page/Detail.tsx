import { CircleChevronLeft, Minus, Plus, ShoppingCart } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { fetchMenu, fetchOptions } from "../../api/fetchData";
import useOrderStore from "../../store/useOrderStore";

// 1. 메뉴에 옵션 붙이기
// 2. 장바구니에 담은 후 초기화 하기
export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [menu, setMenu] = useState<Menu | null>(null);
  // 사용자가 선택한 옵션상태 관리
  const [selectedOpt, setSelectedOpt] = useState<SelectedOpt[]>([]);
  const [initOpt, setInitOpt] = useState<SelectedOpt[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [amount, setAmount] = useState(1);
  const handleOrderMenu = useOrderStore((state) => state.handleOrderMenu);
  const order = useOrderStore((state) => state.order);

  useEffect(() => {
    if (!id) {
      toast.error("상품을 조회할 수 없습니다.");
      navigate("/menu");
      return;
    }

    const fetchData = async () => {
      try {
        const [menuData, optionsData] = await Promise.all([
          fetchMenu(id),
          fetchOptions(),
        ]);

        const optionData = optionsData.filter((opt) =>
          menuData.optionIds.includes(opt.id),
        );

        const menuOpt = optionData.map((opt) => {
          const defaultIdx = opt.labels.indexOf(opt.default);
          const defaultLabel = opt.default;
          const defaultPrice = opt.prices?.[defaultIdx];

          return {
            id: opt.id,
            name: opt.name,
            price: defaultLabel === "" ? [] : [defaultPrice],
            value: defaultLabel === "" ? [] : [defaultLabel],
          };
        });

        const result = {
          ...menuData,
          options: optionData,
        };

        setMenu(result);
        setSelectedOpt(menuOpt);
        setInitOpt(menuOpt);
      } catch {
        toast.error("상품을 찾을 수 없습니다.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleIncreaseAmount = () => {
    setAmount((prev) => prev + 1);
  };

  const handleDecreaseAmount = () => {
    if (amount <= 1) return;

    setAmount((prev) => prev - 1);
  };

  const handleSelectOpt = (
    id: number,
    label: string,
    maxSelect: number,
    price: number,
  ) => {
    setSelectedOpt((prev) =>
      prev.map((option) => {
        if (option.id !== id) return option;

        // 이미 선택된 옵션인지 확인
        const isSelected = option.value.includes(label);
        // 이미 선택한 옵션의 index 번호 찾기
        const selectedIdx = option.value.indexOf(label);
        // 선택한거 보다 더 많이 있는지
        const isMaxValue = option.value.length >= maxSelect;

        if (maxSelect === 1) {
          return {
            ...option,
            value: [label],
            price: [price],
          };
        }

        if (!isSelected && isMaxValue) return option;

        return {
          ...option,
          // 이미 선택된 옵션이면 제거
          value: isSelected
            ? option.value.filter((item) => item !== label)
            : [...option.value, label],
          price: isSelected
            ? option.price.filter((_, index) => index !== selectedIdx)
            : [...option.price, price],
        };
      }),
    );
  };

  const optionPrice = selectedOpt
    .flatMap((opt) => opt.price)
    .reduce((a, b) => a + b, 0);

  const handleAddCart = () => {
    if (menu) {
      const orderMenu = {
        id: menu.id,
        title: menu.title,
        price: menu.price,
        iconImg: menu.iconImg,
        selectedOpt: selectedOpt,
        amount: amount,
      };

      handleOrderMenu(orderMenu);
      setSelectedOpt(initOpt);

      toast.success(`${menu.title}이(가) 담겼습니다.`);
    }
  };

  return (
    <>
      <Header>
        <Link to="/menu" className="flex items-center gap-1">
          <CircleChevronLeft strokeWidth={1} />
          <span>이전</span>
        </Link>
        <Link to="/cart" className="relative">
          <span className="absolute -top-1 -right-1 bg-(--accent)  w-4 h-4 rounded-full text-(--bg) text-xs flex justify-center items-center">
            {order.orderMenu.length}
          </span>
          <ShoppingCart />
        </Link>
      </Header>

      <main className="relative">
        {isLoading || (!menu && <h1>로딩중...</h1>)}
        {/* 이미지 & 타이틀 & 설명 & 수량 & 가격 */}

        {!isLoading && menu && (
          <>
            <section>
              <img
                src={menu.iconImg}
                alt={menu.title}
                className="w-1/4 mx-auto"
              />
              <h2 className="text-xl font-bold mt-4">{menu.title}</h2>
              <p className="text-(--text-sub)">{menu.description}</p>

              <div className="flex justify-between items-center mt-4">
                {/* 가격 */}
                <strong className="text-2xl">
                  {menu.price.toLocaleString("ko-KR")}원
                </strong>

                {/* 수량 조절 버튼 */}
                <div className="rounded-md bg-(--bg-disabled) flex items-center p-2">
                  <button
                    type="button"
                    onClick={handleDecreaseAmount}
                    className="px-2">
                    <Minus strokeWidth={1} stroke="var(--text-sub)" />
                  </button>
                  <div className="flex justify-center items-center bg-(--bg) rounded-md py-2 w-15">
                    <p>{amount}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleIncreaseAmount}
                    className="px-2">
                    <Plus strokeWidth={1} stroke="var(--text-sub)" />
                  </button>
                </div>
              </div>
            </section>

            {/* 옵션 */}
            <section>
              {menu.options.map((option) => (
                <div
                  key={option.name}
                  className="border-b border-(--border) py-5">
                  <div className="flex flex-row-reverse justify-end items-center gap-5">
                    <span
                      className={`py-2 px-4 text-xs rounded-md ${option.require ? "text-(--bg) bg-(--accent-sub)" : "text-(--text-sub) bg-(--bg-disabled)"} `}>
                      {option.require ? "필수" : "선택"}
                    </span>
                    <h3 className="text-xl font-bold">{option.name}</h3>
                  </div>

                  <ul className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4 mt-5">
                    {option.labels.map((label, index) => {
                      const price = option.prices?.[index];
                      const maxSelect = option.maxSelect;
                      const targetOpt = selectedOpt.find(
                        (opt) => opt.id === option.id,
                      );

                      return (
                        <li key={label}>
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectOpt(
                                option.id,
                                label,
                                maxSelect,
                                price,
                              )
                            }
                            className={`border border-(--border) rounded-md w-full py-2 px-4 ${targetOpt?.value.includes(label) ? "bg-(--accent) text-(--text)" : "bg-(--bg) text-(--text-sub)"}`}>
                            {option.iconImg && (
                              <img
                                src={option.iconImg[index]}
                                alt={option.labels[index]}
                                className="w-10 mx-auto"
                              />
                            )}
                            <p>{label}</p>
                            {option.prices && (
                              <span>+{option.prices?.[index]}</span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </section>

            {/* 하단 최종 금액 */}
            <section className="bg-(--secondary) sticky bottom-0 left-0 w-full p-5 flex justify-between items-center">
              {/* 합계 금액 */}
              <div className="text-(--bg)">
                <h4>합계 금액</h4>
                <strong>
                  {((menu.price + optionPrice) * amount).toLocaleString(
                    "ko-KR",
                  )}
                  원
                </strong>
              </div>
              {/* 담기 취소 버튼 */}
              <div>
                <button
                  type="button"
                  onClick={() => navigate("/menu")}
                  className="border border-(--bg) rounded-md bg-(--bg) text-(--cancel) py-2 px-4">
                  취소
                </button>
                <button
                  type="button"
                  onClick={handleAddCart}
                  className="border border-(--bg) rounded-md bg-(--secondary) text-(--bg) py-2 px-4 ml-5">
                  담기
                </button>
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}
