import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthorsService {
  private authors = [
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Doe',
    },
  ];

  findAll() {
    return this.authors;
  }

  findOne(id: number) {
    return this.authors.find((author) => author.id === id);
  }

  search(term: string) {
    const res = this.authors.filter(
      (author) =>
        author.firstName.toLowerCase().includes(term.toLowerCase()) ||
        author.lastName.toLowerCase().includes(term.toLowerCase()),
    );

    return res;
  }
}
