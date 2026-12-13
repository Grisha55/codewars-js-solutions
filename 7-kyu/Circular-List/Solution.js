class CircularList {
  constructor(...args) {
    if (args.length === 0) {
      throw new Error("CircularList requires at least one element");
    }
    this._list = args;
    this._nextIndex = 0;
    this._prevIndex = 0;
  }

  next() {
    const value = this._list[this._nextIndex];
    this._nextIndex = (this._nextIndex + 1) % this._list.length;
    this._prevIndex =
      (this._nextIndex - 1 + this._list.length) % this._list.length;
    return value;
  }

  prev() {
    this._prevIndex =
      (this._prevIndex - 1 + this._list.length) % this._list.length;
    const value = this._list[this._prevIndex];
    this._nextIndex = (this._prevIndex + 1) % this._list.length;
    return value;
  }
}
