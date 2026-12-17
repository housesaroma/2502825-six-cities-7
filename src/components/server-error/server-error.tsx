import {Link} from 'react-router-dom';
import {AppRoute} from '../../const';
import HeaderNav from '../header-nav/header-nav';

type ServerErrorProps = {
  onRetry: () => void;
};

function ServerError({onRetry}: ServerErrorProps): JSX.Element {
  return (
    <div className="page page--gray">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link" to={AppRoute.Main}>
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width="81" height="41" />
              </Link>
            </div>
            <HeaderNav />
          </div>
        </div>
      </header>

      <main className="page__main">
        <div className="container">
          <h1>Server is not available</h1>
          <p>Failed to load data. Please check your connection and try again later.</p>
          <button className="form__submit button" type="button" onClick={onRetry}>Try again</button>
        </div>
      </main>
    </div>
  );
}

export default ServerError;
