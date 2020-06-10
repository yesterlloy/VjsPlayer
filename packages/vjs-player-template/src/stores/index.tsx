import HomeStore from './module/HomeStore'

/*
const contexts = require.context('./module', false, /\.ts/);
let _stores = {}

contexts.keys().forEach(key => {
  let name = /\.\/(\S+).ts$/g.exec(key)[1];
  name = name.charAt(0).toUpperCase() + name.slice(1)
  _stores[name] = contexts(key).default;
});
*/

const stores = {
  HomeStore,
}

export default stores
