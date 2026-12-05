function filter(head, p) {
  const dummy = new Node(null);
  let tail = dummy;
  let cur = head;

  while (cur) {
    if (p(cur.data)) {
      tail.next = new Node(cur.data);
      tail = tail.next;
    }
    cur = cur.next;
  }

  return dummy.next;
}
