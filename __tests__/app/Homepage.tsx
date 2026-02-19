import React from 'react';
import { render, screen } from '@testing-library/react';

// Mock de next/image para que solo devuelva un <img>
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: any) => (
    <img src={src} alt={alt} {...props} />
  ),
}));

// Ajusta la ruta relativa subiendo dos niveles hasta la carpeta raíz
import { Aside } from '../../components/Aside';
import categoriesData from '../../data/categories.json';

describe('Aside component', () => {
  it('renders all categories from data capitalized', () => {
    render(<Aside />);
    categoriesData.forEach((rawCategory: string) => {
      const capitalized = rawCategory
        .split(' ')
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
        )
        .join(' ');
      expect(screen.getByText(capitalized)).toBeInTheDocument();
    });
  });

  it('has correct accessibility roles', () => {
    render(<Aside />);
    const aside = screen.getByRole('complementary');
    expect(aside).toBeInTheDocument();

    expect(screen.getByRole('list')).toBeInTheDocument();
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(categoriesData.length);
  });
});
