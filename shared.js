document.addEventListener('alpine:init', () => {
  Alpine.store('cart', {
      items: [],
      add(product) {
          if (!this.items.find(i => i.id === product.id)) {
              this.items.push(product);
              alert(product.name + ' added to your enquiry list!');
          }
      },
      remove(id) {
          this.items = this.items.filter(i => i.id !== id);
      },
      get count() {
          return this.items.length;
      }
  });
});
