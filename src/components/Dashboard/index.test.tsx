import { useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import type { DataEstabelecimento } from '@/app/dashboard/page';
import { TooltipProvider } from '@/components/ui/tooltip';
import { DashboardComponent } from '.';

function Dashboard() {
  const [data, setData] = useState<DataEstabelecimento>(null);
  return (
    <TooltipProvider>
      <DashboardComponent data={data} setData={setData} />
    </TooltipProvider>
  );
}

describe('DashboardComponent', () => {
  it('shows nothing until a search runs', () => {
    render(<Dashboard />);
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  it('searches companies and lists the first page', async () => {
    const user = userEvent.setup();
    render(<Dashboard />);

    await user.click(screen.getByRole('button', { name: 'Pesquisar' }));

    const table = await screen.findByRole('table');
    // header row + a page of 20 companies
    expect(within(table).getAllByRole('row')).toHaveLength(21);
  });

  it('narrows the results by company name', async () => {
    const user = userEvent.setup();
    render(<Dashboard />);

    await user.type(screen.getByLabelText('Razão Social'), 'aurora');
    await user.click(screen.getByRole('button', { name: 'Pesquisar' }));

    const table = await screen.findByRole('table');
    const rows = within(table).getAllByRole('row').slice(1);
    expect(rows.length).toBeGreaterThan(0);
    rows.forEach((row) => expect(row).toHaveTextContent(/AURORA/));
  });
});
