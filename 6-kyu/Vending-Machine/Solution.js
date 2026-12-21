class VendingMachine {
  constructor(items, money) {
    this.items = items;
    this.money = money;
  }

  vend(selection, itemMoney) {
    const curItem = this.items.find(
      (item) => item.code.toLowerCase() === selection.toLowerCase(),
    );

    if (!curItem) {
      return `Invalid selection! : Money in vending machine = ${this.money.toFixed(2)}`;
    }

    if (itemMoney < curItem.price) {
      return "Not enough money!";
    }

    if (curItem.quantity === 0) {
      return `${curItem.name}: Out of stock!`;
    }

    curItem.quantity--;
    this.money += curItem.price;

    const change = itemMoney - curItem.price;

    if (change === 0) {
      return `Vending ${curItem.name}`;
    }

    return `Vending ${curItem.name} with ${change.toFixed(2)} change.`;
  }
}
