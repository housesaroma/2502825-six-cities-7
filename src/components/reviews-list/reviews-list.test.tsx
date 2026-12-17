import {render, screen} from '@testing-library/react';
import {MAX_REVIEWS_COUNT} from '../../const';
import {makeFakeReview} from '../../test-mocks';
import ReviewsList from './reviews-list';

describe('Component: ReviewsList', () => {
  it('should render total reviews count and no more than 10 reviews', () => {
    const reviews = Array.from({length: MAX_REVIEWS_COUNT + 2}, makeFakeReview);

    render(<ReviewsList reviews={reviews} />);

    expect(screen.getByText(String(reviews.length))).toHaveClass('reviews__amount');
    expect(screen.getAllByRole('listitem')).toHaveLength(MAX_REVIEWS_COUNT);
  });

  it('should render reviews from newest to oldest', () => {
    const oldReview = {...makeFakeReview(), date: '2019-04-15T12:00:00.000Z'};
    const newReview = {...makeFakeReview(), date: '2020-06-15T12:00:00.000Z'};

    render(<ReviewsList reviews={[oldReview, newReview]} />);

    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent(newReview.comment);
    expect(items[1]).toHaveTextContent(oldReview.comment);
  });
});
