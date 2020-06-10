import { observable, action } from 'mobx';
import { string, bool } from 'prop-types';



class CommonStore {

  @observable title = "";
  @observable finished = false;
  @observable screenId = '';

  constructor() {
    this.title = 'My Title';
    this.finished = false;
  }

  @action setScreenId = (id) => {
    console.info(id, "屏幕id 信息")
    this.screenId = id;
  }


  @action changeFinished = (status) => {
    this.finished = status
  }
}

export default new CommonStore();