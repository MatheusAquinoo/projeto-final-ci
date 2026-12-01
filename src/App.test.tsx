import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';

describe('PlanoCerto SPA integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders header, monetization banner and the full catalog', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'PlanoCerto' })).toBeInTheDocument();
    expect(screen.getByLabelText('Espaço publicitário')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('Ultra 4K Família')).toBeInTheDocument();
    expect(screen.getByText('v9.9.9')).toBeInTheDocument();
  });

  it('filters by search query, handles empty state and resets filters', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByLabelText('Buscar serviço ou benefício');
    await user.type(searchInput, 'inexistente-xyz');

    expect(screen.getByText('Nenhum plano encontrado com esses filtros.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Redefinir filtros' }));
    expect(screen.getByText('Ultra 4K Família')).toBeInTheDocument();
  });

  it('filters by category, price ceiling, ad-free checkbox and sort order', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Streaming' }));
    expect(screen.getByText('4')).toBeInTheDocument();

    await user.click(screen.getByLabelText('Apenas sem anúncios'));
    expect(screen.getByText('2')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Até:'), '40');
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('Standard Sem Anúncios')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Ordenar planos'), 'price-asc');
    await user.click(screen.getByRole('button', { name: 'Limpar filtros' }));
    expect(screen.getByText('12')).toBeInTheDocument();
  });

  it('adds plans to combo, switches billing cycle, splits cost and persists in localStorage', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    const addButtons = screen.getAllByRole('button', { name: 'Adicionar ao combo' });
    await user.click(addButtons[0]);

    expect(screen.getByText('Combo: 1')).toBeInTheDocument();
    expect(window.localStorage.getItem('planocerto:combo:v1')).toContain('cineplus-4k');

    await user.click(screen.getByRole('button', { name: 'Mensal' }));
    expect(screen.getByRole('button', { name: 'Mensal' })).toHaveAttribute('aria-pressed', 'true');

    await user.selectOptions(screen.getByLabelText('Dividir por:'), '2');
    expect(screen.getByText('Por pessoa/mês (2x)')).toBeInTheDocument();

    // Unmount and remount to confirm persistence
    unmount();
    render(<App />);
    expect(screen.getByText('Combo: 1')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Limpar combo' }));
    expect(screen.getByText('Combo: 0')).toBeInTheDocument();
  });

  it('handles corrupted localStorage gracefully', () => {
    window.localStorage.setItem('planocerto:combo:v1', '{invalid-json');
    render(<App />);
    expect(screen.getByText('Combo: 0')).toBeInTheDocument();

    window.localStorage.setItem('planocerto:combo:v1', JSON.stringify({ not: 'an-array' }));
    render(<App />);
    expect(screen.getAllByText('Combo: 0').length).toBeGreaterThan(0);
  });

  it('compares up to 3 plans side-by-side and highlights best value', async () => {
    const user = userEvent.setup();
    render(<App />);

    const compareButtons = screen.getAllByRole('button', { name: 'Comparar' });
    await user.click(compareButtons[0]);
    await user.click(compareButtons[1]);
    await user.click(compareButtons[2]);

    const compareSection = screen.getByLabelText('Comparação lado a lado de planos');
    expect(within(compareSection).getByText('Comparador Lado a Lado (3/3)')).toBeInTheDocument();
    expect(within(compareSection).getByText('Melhor custo-benefício')).toBeInTheDocument();

    // 4th unselected compare button should be disabled when 3 are active
    const remainingCompareButtons = screen.getAllByRole('button', { name: 'Comparar' });
    expect(remainingCompareButtons[0]).toBeDisabled();

    // Remove one plan from comparison via table close button
    const removeButtons = within(compareSection).getAllByRole('button', {
      name: /Remover .* da comparação/,
    });
    await user.click(removeButtons[0]);
    expect(within(compareSection).getByText('Comparador Lado a Lado (2/3)')).toBeInTheDocument();

    await user.click(within(compareSection).getByRole('button', { name: 'Limpar comparação' }));
    expect(screen.queryByLabelText('Comparação lado a lado de planos')).not.toBeInTheDocument();
  });
});
