import { Component, OnInit, ViewChild } from '@angular/core';
import {ApiService } from '../services/api/api.service';
import { IonInfiniteScroll } from '@ionic/angular';
import { config } from '../config';
import {CommonService} from '../common/common.service';
import { CallNumber } from "@ionic-native/call-number/ngx";
import { Router, ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
})
export class HistoryPage implements OnInit {
	 @ViewChild(IonInfiniteScroll) infiniteScroll: IonInfiniteScroll;
	 images_url=config.IMAGES_URL;
	 logged_in_user_data:any;
	 main_web_url=config.MAIN_LINK;
	 errors:any=['',null,undefined];
	 next:any;
	 next_offset:any;
	 history:any;
   date_new:any;
   seconds:any;
   interval:any
   aDay:any;
   formatted:any;
   search:any;
   public reply: any ='';
  constructor(public api:ApiService,private common: CommonService,private callNumber: CallNumber,public activatedRoute: ActivatedRoute) { 
      if (activatedRoute.snapshot.parent.routeConfig.path === 'reply-history') {
        this.reply = 'reply-';
      } 
 	 
  }
  hideMesearch=false;
  hideMe=false;
  call_number: any = '';
  toggleClass(){
    this.hideMesearch=!this.hideMesearch;
  }

  openDialer(){
    this.call_number = '';
    this.hideMe = !this.hideMe;
  }
  callNewNumber(){
    if(this.call_number){
      this.callNumber
            .callNumber(this.call_number, true)
            .then((res) => console.log("Launched dialer!", res))
            .catch((err) => console.log("Error launching dialer", err));
    }else{
      this.common.presentToast('Please selct any number before call.','danger');
    }

  }
  updateNumber(number){
    if(number != -1){
      this.call_number = this.call_number+number;
    }else{
      this.call_number = this.call_number.slice(0, -1);
    }
    
  }
  hide() {
    this.hideMe = !this.hideMe;
  }

  ngOnInit() {
  }
  timeSince(date) {
      // this.date_new = new Date();
      // this.aDay = 24*60*60*1000;
      // this.formatted = new Date(date-this.aDay);
      // this.seconds = Math.floor((this.date_new - this.formatted) / 1000);

      // this.interval = this.seconds / 31536000;

      // if (this.interval > 1) {
      //   return Math.floor(this.interval) + " years";
      // }
      // this.interval = this.seconds / 2592000;
      // if (this.interval > 1) {
      //   return Math.floor(this.interval) + " months";
      // }
      // this.interval = this.seconds / 86400;
      // if (this.interval > 1) {
      //   return Math.floor(this.interval) + " days";
      // }
      // this.interval = this.seconds / 3600;
      // if (this.interval > 1) {
      //   return Math.floor(this.interval) + " hours";
      // }
      // this.interval = this.seconds / 60;
      // if (this.interval > 1) {
      //   return Math.floor(this.interval) + " minutes";
      // }
      // return Math.floor(this.seconds) + " seconds";
  }
  ionViewDidEnter(){
    this.logged_in_user_data = this.api.decryptData(localStorage.getItem('user_token'),config.ENC_SALT);
    const frmData = new FormData();
    frmData.append("id",  this.logged_in_user_data);  
    this.common.presentLoading();    
       this.api.post(this.reply+'call-history', frmData,'').subscribe((result) => {
            this.common.stopLoading();
            var res;
            res = result;
            if(res.status==1){
              //console.log(res);
              this.history=res.history;
              this.next=res.next;
              this.next_offset=res.next_offset;
              this.search = '';
              
            } else{
              this.common.presentToast('Whoops something went wrong.','danger');
            } 
          },
          err => {
          });
   
  }
  searchHistory(event){
    setTimeout(() => {
       const frmData = new FormData();
        frmData.append("id",  this.logged_in_user_data); 
        frmData.append("search",  this.search); 
        this.api.post(this.reply+'search_call_history', frmData,'').subscribe((result) => {
              var res;
              res = result;
              if(res.status==1){
                //console.log(res);
                this.infiniteScroll.disabled = false;
                this.history=res.history;
                this.next=res.next;
                this.next_offset=res.next_offset;                
              } else{
                this.common.presentToast('Whoops something went wrong.','danger');
              } 
            },
            err => {
          });
    }, 500);

   
  }
  loadData(event) {
    if(this.next>0){
      setTimeout(() => {
      //console.log('Done');
      event.target.complete();
      this.common.presentLoading();  
      const frmData = new FormData();
      frmData.append("id",  this.logged_in_user_data); 
      frmData.append("search",  this.search); 
      frmData.append("next_offset",  this.next_offset);
      this.api.post(this.reply+'load-more-callhistory', frmData,'').subscribe((result) => {
            this.common.stopLoading();
            var res;
            res = result;
            if(res.status==1){
              if(res.history.length>0){
                this.history = this.history.concat(res.history);
               // console.log(this.prospects);
                this.next=res.next;
                this.next_offset=res.next_offset;
                if(res.next == 0){
                   event.target.disabled = true;
                }
              }
              
            } else{
              this.common.presentToast('Whoops something went wrong.','danger');
            } 
          },
          err => {
          });
      
        }, 500);
    }else{
      event.target.disabled = true;
    }
    
  }

}
