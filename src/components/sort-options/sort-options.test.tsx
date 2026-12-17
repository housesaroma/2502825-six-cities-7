import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {SortType} from '../../const';
import SortOptions from './sort-options';

describe('Component: SortOptions', () => {
  it('should render all sort types with closed list', () => {
    render(<SortOptions activeSort={SortType.Popular} onSortChange={() => undefined} />);

    expect(screen.getByText('Sort by')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(Object.values(SortType).length);
    expect(screen.getByRole('list')).not.toHaveClass('places__options--opened');
  });

  it('should show and mark active sort type', () => {
    render(<SortOptions activeSort={SortType.TopRated} onSortChange={() => undefined} />);

    const [sortingType, activeOption] = screen.getAllByText(SortType.TopRated);

    expect(sortingType).toHaveClass('places__sorting-type');
    expect(activeOption).toHaveClass('places__option--active');
    expect(screen.getByText(SortType.Popular)).not.toHaveClass('places__option--active');
  });

  it('should open list on click by active sort type', async () => {
    render(<SortOptions activeSort={SortType.Popular} onSortChange={() => undefined} />);

    await userEvent.click(screen.getAllByText(SortType.Popular)[0]);

    expect(screen.getByRole('list')).toHaveClass('places__options--opened');
  });

  it('should call "onSortChange" and close list on option click', async () => {
    const handleSortChange = vi.fn();
    render(<SortOptions activeSort={SortType.Popular} onSortChange={handleSortChange} />);

    await userEvent.click(screen.getAllByText(SortType.Popular)[0]);
    await userEvent.click(screen.getByText(SortType.PriceHighToLow));

    expect(handleSortChange).toHaveBeenCalledTimes(1);
    expect(handleSortChange).toHaveBeenCalledWith(SortType.PriceHighToLow);
    expect(screen.getByRole('list')).not.toHaveClass('places__options--opened');
  });
});
