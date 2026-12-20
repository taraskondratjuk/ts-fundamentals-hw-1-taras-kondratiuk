import { Book } from "./book";
import type { BookId } from "./types";

export class Library {
  private items: Map<BookId, Book> = new Map();

  add(item: Book): void {
    if (this.items.has(item.id)) {
      throw new Error("Item already exists");
    }
    this.items.set(item.id, item);
  }

  remove(id: BookId): void {
    const book = this.getBookOrThrow(id);
    if (book.getStatus() === "borrowed") {
      throw new Error("Cannot remove borrowed item");
    }
    this.items.delete(id);
  }

  listAll(): Book[] {
    return [...this.items.values()];
  }

  listAvailable(): Book[] {
    return this.listAll().filter((book) => book.getStatus() === "available");
  }

  borrow(bookId: BookId, personName: string): void {
    this.getBookOrThrow(bookId).markBorrowed(personName);
  }

  return(bookId: BookId): void {
    this.getBookOrThrow(bookId).markReturned();
  }

  private getBookOrThrow(id: BookId): Book {
    const book = this.items.get(id);
    if (!book) {
      throw new Error("Book not found");
    }
    return book;
  }
}
