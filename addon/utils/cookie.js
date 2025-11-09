export default class Cookie {
  constructor(name, value = '', domain, maxAge, path, secure) {
    this.name =
      name.indexOf(this.prefix) > -1 ? name.replace(this.prefix, '') : name;
    this.value = value;
    this.domain = domain;
    this.maxAge = maxAge;
    this.path = path;
    this.secure = secure;
  }

  get prefix() {
    const modulePrefix = 'app';

    return `${modulePrefix}_`;
  }

  get fullName() {
    return `${this.prefix}${this.name}`;
  }
}
