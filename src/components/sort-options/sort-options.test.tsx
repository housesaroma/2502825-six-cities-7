import {render, screen} from '@testing-library/react';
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
});
