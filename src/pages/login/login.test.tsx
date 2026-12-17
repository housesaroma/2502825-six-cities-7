import {render, screen} from '@testing-library/react';
import {withHistory, withStore} from '../../test-wrappers';
import LoginPage from './login';

describe('Page: LoginPage', () => {
  it('should render login form for unauthorized user', () => {
    const {withStoreComponent} = withStore(withHistory(<LoginPage />));

    render(withStoreComponent);

    expect(screen.getByRole('heading', {name: 'Sign in'})).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toHaveAttribute('type', 'email');
    expect(screen.getByPlaceholderText('Password')).toHaveAttribute('type', 'password');
    expect(screen.getByRole('button', {name: 'Sign in'})).toBeInTheDocument();
  });
});
