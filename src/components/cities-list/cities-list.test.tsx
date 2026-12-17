import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {CITIES} from '../../const';
import CitiesList from './cities-list';

describe('Component: CitiesList', () => {
  const cities = CITIES.map(({name}) => name);

  it('should render all cities', () => {
    render(<CitiesList cities={cities} activeCity="Paris" onCityClick={() => undefined} />);

    cities.forEach((city) => {
      expect(screen.getByText(city)).toBeInTheDocument();
    });
  });

  it('should mark only active city', () => {
    render(<CitiesList cities={cities} activeCity="Amsterdam" onCityClick={() => undefined} />);

    expect(screen.getByText('Amsterdam').closest('a')).toHaveClass('tabs__item--active');
    expect(screen.getByText('Paris').closest('a')).not.toHaveClass('tabs__item--active');
  });

  it('should call "onCityClick" with clicked city', async () => {
    const handleCityClick = vi.fn();
    render(<CitiesList cities={cities} activeCity="Paris" onCityClick={handleCityClick} />);

    await userEvent.click(screen.getByText('Cologne'));

    expect(handleCityClick).toHaveBeenCalledTimes(1);
    expect(handleCityClick).toHaveBeenCalledWith('Cologne');
  });
});
