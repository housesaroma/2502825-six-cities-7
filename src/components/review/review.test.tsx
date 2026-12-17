import {render, screen} from '@testing-library/react';
import {makeFakeReview} from '../../test-mocks';
import Review from './review';

describe('Component: Review', () => {
  it('should render author, text and date in "Month Year" format', () => {
    const review = {...makeFakeReview(), date: '2019-04-15T12:00:00.000Z'};

    render(<Review review={review} />);

    expect(screen.getByText(review.user.name)).toBeInTheDocument();
    expect(screen.getByText(review.comment)).toBeInTheDocument();
    expect(screen.getByAltText('Reviews avatar')).toHaveAttribute('src', review.user.avatarUrl);
    expect(screen.getByText('April 2019')).toHaveAttribute('datetime', '2019-04-15');
  });
});
