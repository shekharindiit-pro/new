import { Component, OnInit } from '@angular/core';
import {IonSlides} from '@ionic/angular';
import { ViewChild } from '@angular/core';
import { CommonService } from "../common/common.service";
import { config } from "../config";
import { ApiService } from "../services/api/api.service";
import { GlobalFooService } from "../services/globalFooService.service";

@Component({
  selector: 'app-after-signup',
  templateUrl: './after-signup.page.html',
  styleUrls: ['./after-signup.page.scss'],
})
export class AfterSignupPage implements OnInit {
  @ViewChild(IonSlides) slides: IonSlides;
  constructor(public api: ApiService,private globalFooService: GlobalFooService,private common: CommonService) { }

  ngOnInit() {
  }
 public slideOpts2 = {
    slidesPerView: 1,
    spaceBetween: 0,
    speed: 400,
    loop:false,
    
    autoplay:false,
  }
  nextScreen(){
   this.slides.slideTo(2, 500);
  }
  goToHome(){
    var logged_in_user_id = this.api.decryptData(
      localStorage.getItem("user_token"),
      config.ENC_SALT
    );
    const frmData = new FormData();
    frmData.append("id", logged_in_user_id);
    this.common.presentLoading();
    this.api.post("get_user_details", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        if (res.status == 1) {
          this.globalFooService.publishSomeData({
            foo: { data: res.data },
          });
          this.api.navCtrl.navigateRoot("/home");
         
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger");
        }
      },
      (err) => {}
    );
  }

}
