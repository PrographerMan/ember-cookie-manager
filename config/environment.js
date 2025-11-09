'use strict';

module.exports = function () {
  let ENV = {
    'ember-cookie-manager': {
      defaults: {
        domain: 'localhost',
        maxAge: 86400 * 7,
        path: '/',
        secure: true,
      },
    },
  };

  return ENV;
}