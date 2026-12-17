import {render, screen} from '@testing-library/react';
import {RATING_OPTIONS} from '../../const';
import {withStore} from '../../test-wrappers';
import ReviewForm from './review-form';

describe('Component: ReviewForm', () => {
  it('should render empty form with disabled submit button', () => {
    const {withStoreComponent} = withStore(<ReviewForm offerId="some-id" />);

    render(withStoreComponent);

    expect(screen.getByLabelText('Your review')).toHaveValue('');
    expect(screen.getAllByRole('radio')).toHaveLength(RATING_OPTIONS.length);
    screen.getAllByRole('radio').forEach((input) => expect(input).not.toBeChecked());
    expect(screen.getByRole('button', {name: 'Submit'})).toBeDisabled();
  });
});
