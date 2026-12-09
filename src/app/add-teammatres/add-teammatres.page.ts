import { Component, OnInit } from '@angular/core';
import {CommonService} from '../common/common.service';
import {ApiService } from '../services/api/api.service';
import { config } from '../config';

@Component({
  selector: 'app-add-teammatres',
  templateUrl: './add-teammatres.page.html',
  styleUrls: ['./add-teammatres.page.scss'],
})
export class AddTeammatresPage implements OnInit {
  hideMe=false;
  logged_in_user_id:any;
  logged_in_user_data:any;
  images_url=config.IMAGES_URL;
  main_web_url=config.MAIN_LINK;
  errors:any=['',null,undefined];
  mail_list:any;
  team_id:any;
  allimg:any;
  email:any;
  is_submit:boolean=false;
  reg_exp:any;
  constructor(public api:ApiService,private common: CommonService) { 
    this.reg_exp = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  }

  ngOnInit() {
  }
  hide() {
    this.hideMe = !this.hideMe;
  }
  hideInvite(id) {
    this.hideMe = !this.hideMe;
    this.team_id = id;
  }
  ionViewDidEnter(){
    this.logged_in_user_id = this.api.decryptData(localStorage.getItem('user_token'),config.ENC_SALT);
    const frmData = new FormData();
    frmData.append("id",  this.logged_in_user_id);  
    this.common.presentLoading();  
    this.api.post('add_teammates', frmData,'').subscribe((result) => {
          this.common.stopLoading();
          var res;
          res = result;
           console.log(res);
          if(res.status==1){
            this.logged_in_user_data = res.data;
            this.allimg = res.allimg;
            this.mail_list = res.mail_list;       
          } else{
            this.common.presentToast('Whoops something went wrong.','danger');
          } 
        },
        err => {
        });
  }
  sendInvite(){
    this.is_submit = true;
       if(this.errors.indexOf(this.email) >= 0  || !this.reg_exp.test(String(this.email).toLowerCase())){
          return false;
      }else{
      
        const frmData = new FormData();
        frmData.append('id', this.logged_in_user_id);
        frmData.append("email",  this.email);  
        frmData.append("team_id",  this.team_id);   
        frmData.append("inviteby", 'email');     
        this.common.presentLoading();
        this.api.post('invitation', frmData,'').subscribe((result) => {
          this.common.stopLoading();
          var res;
          res = result;
          var now = res.nowinsert;
          if(res.status==1){
            this.hideMe = !this.hideMe;
            this.common.presentToast(now+' invitation has been sent successfully.','success');
            this.email = '';
            this.team_id = '';
          }else if(res.status==3){        
            this.common.presentToast('Please enter another email address.','danger');
          }else if(res.status == 0){
            this.common.presentToast('Invitation has already been sent.','danger');
          }else if(res.status == 2){
            this.common.presentToast('You have reached your maximum limit. Please contact us to create more.','danger');
          }else{
            this.common.presentToast('Error while performing action, please try later.','danger');
          } 
          },
          err => {
          });
        }
  }

}
