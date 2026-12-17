import {render, screen, waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {APIRoute, RATING_OPTIONS} from '../../const';
import {postReviewAction} from '../../store/api-actions';
import {extractActionsTypes, makeFakeReview} from '../../test-mocks';
import {withStore} from '../../test-wrappers';
import ReviewForm from './review-form';

const OFFER_ID = 'some-id';
const VALID_COMMENT = 'Nice place to stay, '.repeat(3);
const SHORT_COMMENT = 'Too short';

describe('Component: ReviewForm', () => {
  const fillForm = async (comment: string) => {
    await userEvent.click(screen.getByTitle('perfect'));
    await userEvent.type(screen.getByLabelText('Your review'), comment);
  };

  it('should render empty form with disabled submit button', () => {
    const {withStoreComponent} = withStore(<ReviewForm offerId={OFFER_ID} />);

    render(withStoreComponent);

    expect(screen.getByLabelText('Your review')).toHaveValue('');
    expect(screen.getAllByRole('radio')).toHaveLength(RATING_OPTIONS.length);
    screen.getAllByRole('radio').forEach((input) => expect(input).not.toBeChecked());
    expect(screen.getByRole('button', {name: 'Submit'})).toBeDisabled();
  });

  it('should enable submit button when rating is set and comment is long enough', async () => {
    const {withStoreComponent} = withStore(<ReviewForm offerId={OFFER_ID} />);
    render(withStoreComponent);

    await fillForm(VALID_COMMENT);

    expect(screen.getByRole('radio', {checked: true})).toHaveAttribute('value', '5');
    expect(screen.getByRole('button', {name: 'Submit'})).toBeEnabled();
  });

  it('should keep submit button disabled when comment is too short', async () => {
    const {withStoreComponent} = withStore(<ReviewForm offerId={OFFER_ID} />);
    render(withStoreComponent);

    await fillForm(SHORT_COMMENT);

    expect(screen.getByRole('button', {name: 'Submit'})).toBeDisabled();
  });

  it('should block form while sending and clear it after success', async () => {
    let finishRequest: () => void = () => undefined;
    const {withStoreComponent, mockStore, mockAxiosAdapter} = withStore(<ReviewForm offerId={OFFER_ID} />);
    mockAxiosAdapter.onPost(`${APIRoute.Comments}/${OFFER_ID}`).reply(() => new Promise((resolve) => {
      finishRequest = () => resolve([201, makeFakeReview()]);
    }));
    render(withStoreComponent);
    await fillForm(VALID_COMMENT);

    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));

    expect(screen.getByLabelText('Your review')).toBeDisabled();
    expect(screen.getByRole('button', {name: 'Submit'})).toBeDisabled();

    finishRequest();

    await waitFor(() => {
      expect(screen.getByLabelText('Your review')).toBeEnabled();
    });
    expect(screen.getByLabelText('Your review')).toHaveValue('');
    expect(screen.queryByRole('radio', {checked: true})).not.toBeInTheDocument();
    expect(extractActionsTypes(mockStore.getActions())).toEqual([
      postReviewAction.pending.type,
      postReviewAction.fulfilled.type,
    ]);
    expect(JSON.parse(mockAxiosAdapter.history.post[0].data as string)).toEqual({
      comment: VALID_COMMENT.trim(),
      rating: 5,
    });
  });

  it('should show error and keep entered data when sending failed', async () => {
    const {withStoreComponent, mockAxiosAdapter} = withStore(<ReviewForm offerId={OFFER_ID} />);
    mockAxiosAdapter.onPost(`${APIRoute.Comments}/${OFFER_ID}`).reply(400);
    render(withStoreComponent);
    await fillForm(VALID_COMMENT);

    await userEvent.click(screen.getByRole('button', {name: 'Submit'}));

    expect(await screen.findByText('Failed to send your review. Please try again.')).toBeInTheDocument();
    expect(screen.getByLabelText('Your review')).toHaveValue(VALID_COMMENT);
    expect(screen.getByLabelText('Your review')).toBeEnabled();
  });
});
