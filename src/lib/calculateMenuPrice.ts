function calculateMenuPrice(menu: OrderMenu) {
  const optionPrice = menu.selectedOpt
    .flatMap((opt) => opt.price)
    .reduce((a, b) => a + b, 0);

  const totalPrice = (menu.price + optionPrice) * menu.amount;

  return totalPrice;
}

export default calculateMenuPrice;
