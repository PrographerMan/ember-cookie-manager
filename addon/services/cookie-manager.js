import Service from '@ember/service';
import { service } from '@ember/service';
import { A } from '@ember/array';
import Cookie from '../utils/cookie';
// import config from '../config/environment';

export default class CookiesManagerService extends Service {
  @service cookies;

  get cookiesList() {
    return A([new Cookie('policy_agreement')]);
  }

  get defaults() {
    return {
      defaults: {
        domain: 'localhost',
        maxAge: 86400 * 7,
        path: '/',
        secure: true,
      },
    };
  }

  get allCookies() {
    let cookies = this.cookies.read();

    return A(
      Object.keys(cookies).map((cookieName) => {
        const cookieValue = cookies[cookieName];

        return new Cookie(cookieName, cookieValue);
      }),
    );
  }

  write(cookie) {
    const { fullName, value, domain, path, secure, maxAge } = cookie;

    this.cookies.write(fullName, value, { domain, path, secure, maxAge });
  }

  find(cookieName) {
    return this.allCookies.findBy('name', cookieName);
  }
}
