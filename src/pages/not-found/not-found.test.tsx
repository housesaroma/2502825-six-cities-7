import {render, screen} from '@testing-library/react';
import {withHistory} from '../../test-wrappers';
import NotFoundPage from './not-found';

describe('Page: NotFoundPage', () => {
  it('should render message and link to main page', () => {
    render(withHistory(<NotFoundPage />));

    expect(screen.getByText('404. Page not found')).toBeInTheDocument();
    expect(screen.getByRole('link', {name: 'Go to main page'})).toHaveAttribute('href', '/');
  });
});
