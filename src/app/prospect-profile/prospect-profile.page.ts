import { Component, OnInit } from '@angular/core';
import { CommonService } from '../common/common.service';
import { ApiService } from '../services/api/api.service';
import { Router, ActivatedRoute } from '@angular/router';
import { config } from '../config';
import { Location } from '@angular/common';
import { CallNumber } from '@ionic-native/call-number/ngx';
import { Observable } from 'rxjs/Observable';
@Component({
  selector: 'app-prospect-profile',
  templateUrl: './prospect-profile.page.html',
  styleUrls: ['./prospect-profile.page.scss'],
})
export class ProspectProfilePage implements OnInit {
  addopp: boolean = false;
  prospect_id: any;
  prospect_email: any;
  errors: any = ['', null, undefined];
  logged_in_user_id: any;
  hideMe = false;
  hideMe1 = false;
  prospect_info: any;
  prospectNotes: any;
  callHistory:any;
  clicked_url: any;
  ruless: any;
  key_expired: any;
  post_url: any;
  callhisindex:any;
  notesTitle:any = 'Add Notes';
  prosnotesTitle:any = 'Add Notes';
  callhisnote:any;
  prosNotes:any;
  snippets:any;
  callhisId:any;
  integrated_woodpeck_user_id: any;
  edit_prospect_url: any;
  opprtunity_added = 0;
  engagement_score: any;
  main_web_url = config.MAIN_LINK;
  snippt1 = 60;
  snippt2 = 60;
  snippt3 = 60;
  snippt4 = 60;
  snippt5 = 60;
  snippt6 = 60;
  snippt7 = 60;
  snippt8 = 60;
  snippt9 = 60;
  snippt10 = 60;
  snippt11 = 60;
  snippt12 = 60;
  snippt13 = 60;
  snippt14 = 60;
  snippt15 = 60;

  showTxt1 = "more";
  showTxt2 = "more";
  showTxt3 = "more";
  showTxt4 = "more";
  showTxt5 = "more";
  showTxt6 = "more";
  showTxt7 = "more";
  showTxt8 = "more";
  showTxt9 = "more";
  showTxt10 = "more";
  showTxt11 = "more";
  showTxt12 = "more";
  showTxt13 = "more";
  showTxt14 = "more";
  showTxt15 = "more";
  public reply: any ='';
  constructor(
    public activatedRoute: ActivatedRoute,
    public api: ApiService,
    private callNumber: CallNumber,
    private common: CommonService,
    private router: Router,
    private readonly location: Location
  ) {
    if (
      activatedRoute.snapshot.parent.routeConfig.path === 'prospect-profile/:id'
    ) {
      this.prospect_id = activatedRoute.snapshot.paramMap.get('id');
      this.post_url = 'prospect-profile';
    } else if (
      activatedRoute.snapshot.parent.routeConfig.path ===
      'prospect-profile-using/:email'
    ) {
      this.prospect_email = activatedRoute.snapshot.paramMap.get('email');
      this.post_url = 'prospect-profile-using';
    }else if (
      activatedRoute.snapshot.parent.routeConfig.path ===
      'reply-prospect-profile/:id'
    ) {
      this.prospect_id = activatedRoute.snapshot.paramMap.get('id');
      this.post_url = 'reply-prospect-profile';
      this.reply = 'reply-';
    }
  }
hideMe11 = false;
  toggleClass()
  {
     this.hideMe11 =!this.hideMe11
  }
  toggleSkil(val){
    if(val == 1){
      if(this.showTxt1 == "less" ){
        this.showTxt1 = "more";
        this.snippt1 = 61;
      }else{  
        this.showTxt1 = "less";
        this.snippt1 = 60; 
      }
    }else if(val==2){
      if(this.showTxt2 == "less" ){
        this.showTxt2 = "more";
        this.snippt2 = 61;
      }else{  
        this.showTxt2 = "less";
        this.snippt2 = 60; 
      }
    }else if(val==3){
      if(this.showTxt3== "less" ){
        this.showTxt3 = "more";
        this.snippt3 = 61;
      }else{  
        this.showTxt3 = "less";
        this.snippt3 = 60; 
      }
    }else if(val==4){
      if(this.showTxt4 == "less" ){
        this.showTxt4 = "more";
        this.snippt4 = 61;
      }else{  
        this.showTxt4 = "less";
        this.snippt4 = 60; 
      }
    }else if(val==5){
      if(this.showTxt5 == "less" ){
        this.showTxt5 = "more";
        this.snippt5 = 61;
      }else{  
        this.showTxt5 = "less";
        this.snippt5 = 60; 
      }
    }else if(val==6){
      if(this.showTxt6 == "less" ){
        this.showTxt6 = "more";
        this.snippt6= 61;
      }else{  
        this.showTxt6 = "less";
        this.snippt6 = 60; 
      }
    }else if(val==7){
      if(this.showTxt7 == "less" ){
        this.showTxt7 = "more";
        this.snippt7 = 61;
      }else{  
        this.showTxt7 = "less";
        this.snippt7 = 60; 
      }
    }else if(val==8){
      if(this.showTxt8 == "less" ){
        this.showTxt8 = "more";
        this.snippt8 = 61;
      }else{  
        this.showTxt8 = "less";
        this.snippt8 = 60; 
      }
    }else if(val==9){
      if(this.showTxt9 == "less" ){
        this.showTxt9 = "more";
        this.snippt9 = 61;
      }else{  
        this.showTxt9 = "less";
        this.snippt9 = 60; 
      }
    }else if(val==10){
      if(this.showTxt10 == "less" ){
        this.showTxt10 = "more";
        this.snippt10 = 61;
      }else{  
        this.showTxt10 = "less";
        this.snippt10 = 60; 
      }
    }else if(val==11){
      if(this.showTxt11 == "less" ){
        this.showTxt11 = "more";
        this.snippt11 = 61;
      }else{  
        this.showTxt11 = "less";
        this.snippt11 = 60; 
      }
    }else if(val==12){
      if(this.showTxt12 == "less" ){
        this.showTxt12 = "more";
        this.snippt12 = 61;
      }else{  
        this.showTxt12 = "less";
        this.snippt12 = 60; 
      }
    }else if(val==13){
      if(this.showTxt13 == "less" ){
        this.showTxt13 = "more";
        this.snippt13 = 61;
      }else{  
        this.showTxt13 = "less";
        this.snippt13 = 60; 
      }
    }else if(val==14){
      if(this.showTxt14 == "less" ){
        this.showTxt14 = "more";
        this.snippt14 = 61;
      }else{  
        this.showTxt14 = "less";
        this.snippt14 = 60; 
      }
    }else if(val==15){
      if(this.showTxt15 == "less" ){
        this.showTxt15 = "more";
        this.snippt15 = 61;
      }else{  
        this.showTxt15 = "less";
        this.snippt15= 60; 
      }
    }
    
  }
  addoppClick() {
    this.addopp = !this.addopp;
  }
  gotoBack() {
    this.api.navCtrl.back();
  }
  
  hide(index,notes,id,date) {
    this.hideMe = !this.hideMe;
    this.callhisindex = index;
    this.callhisnote = notes;
    this.callhisId = id;
    if(notes && date)
      this.notesTitle = 'Last Updated ('+date+')';
    else
      this.notesTitle = 'Add Notes';
  }
  hideNew(notes,date) {
    this.hideMe1 = !this.hideMe1;
    //this.prosNotes = notes;
    // if(notes && date)
    //   this.prosnotesTitle = 'Last Updated ('+date+')';
    // else
      this.prosnotesTitle = 'Add Notes';
  }
  hide1() {
    this.hideMe = !this.hideMe;
    this.callhisindex = '';
    this.callhisnote = '';
    this.callhisId = '';
    this.notesTitle = 'Add Notes';
  }
  hide2() {
    this.hideMe1 = !this.hideMe1;
    this.prosNotes = '';
    this.prosnotesTitle = 'Add Notes';
  }
  saveprosNotes(){
    const frmData = new FormData();
    if (!this.isEmpty(this.prospect_id)) {
      frmData.append('prospect_id', this.prospect_id);
    } else if (!this.isEmpty(this.prospect_email)) {
      frmData.append('prospect_email', this.prospect_email);
    }
    frmData.append('user_id', this.logged_in_user_id);
    frmData.append('prospect_note', this.prosNotes);
    this.common.presentLoading();
    this.api.post(this.reply+'save-prospect-notes', frmData, '').subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        console.log(res);
        if (res.status == 1) {
          this.common.presentToast(
              'Notes saved successfully.',
              'success'
            );
          this.prospectNotes = res.prospectNotes;
          this.hideMe1 = !this.hideMe1;
          this.prosNotes = '';
        } else {
          this.common.presentToast('Whoops something went wrong.', 'danger');
        }
      },
      (err) => {}
    );
  }
  savehisNotes(){
    const frmData = new FormData();
    frmData.append('id', this.callhisId);
    frmData.append('notes', this.callhisnote);
    this.common.presentLoading();
    this.api.post(this.reply+'save-callhistory-notes', frmData, '').subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        console.log(res);
        if (res.status == 1) {
          this.common.presentToast(
              'Notes saved successfully.',
              'success'
            );
          this.callHistory[this.callhisindex].notes = this.callhisnote;
          this.callHistory[this.callhisindex].updated_at = res.updated_at;
          this.hideMe = !this.hideMe;
          this.callhisindex = '';
          this.callhisnote = '';
          this.callhisId = '';
        } else {
          this.common.presentToast('Whoops something went wrong.', 'danger');
        }
      },
      (err) => {}
    );
  }

  ngOnInit() {}
  ionViewDidEnter() {
    this.common.stopLoading();
    this.logged_in_user_id = this.api.decryptData(
      localStorage.getItem('user_token'),
      config.ENC_SALT
    );

    const frmData = new FormData();
    frmData.append('id', this.logged_in_user_id);
    frmData.append('timezone', Intl.DateTimeFormat().resolvedOptions().timeZone);

    if (!this.isEmpty(this.prospect_id)) {
      frmData.append('prospect_id', this.prospect_id);
    } else if (!this.isEmpty(this.prospect_email)) {
      frmData.append('prospect_email', this.prospect_email);
    }
    this.common.presentLoading();
    this.api.post(this.post_url, frmData, '').subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        console.log(res);
        this.snippt1 = 60;
        this.snippt2 = 60;
        this.snippt3 = 60;
        this.snippt4 = 60;
        this.snippt5 = 60;
        this.snippt6 = 60;
        this.snippt7 = 60;
        this.snippt8 = 60;
        this.snippt9 = 60;
        this.snippt10 = 60;
        this.snippt11 = 60;
        this.snippt12 = 60;
        this.snippt13 = 60;
        this.snippt14 = 60;
        this.snippt15 = 60;
        if (res.status == 1) {
          this.prospect_info = res.prospect_info;
          this.snippets = res.snippets;
          var i = 1;
          if(this.snippets.length > 0){
            this.snippets.forEach(item => {
              if(item.value.length>60){
                console.log(i);
                if(i == 1){
                  this.snippt1 = 61;
                }else if(i == 2){
                  this.snippt2 = 61;
                }else if(i == 3){
                  this.snippt3 = 61;
                }else if(i == 4){
                  this.snippt4 = 61;
                }else if(i == 5){
                  this.snippt5 = 61;
                }else if(i == 6){
                  this.snippt6 = 61;
                }else if(i == 7){
                  this.snippt7 = 61;
                }else if(i == 8){
                  this.snippt8 = 61;
                }else if(i == 9){
                  this.snippt9 = 61;
                }else if(i == 10){
                  this.snippt10 = 61;
                }else if(i == 11){
                  this.snippt11 = 61;
                }else if(i == 12){
                  this.snippt12 = 61;
                }else if(i == 13){
                  this.snippt13 = 61;
                }else if(i == 14){
                  this.snippt14 = 61;
                }else if(i == 15){
                  this.snippt15 = 61;
                }
              }
              i++;
            });            
          }
          this.prospectNotes = res.prospectNotes;
          this.opprtunity_added = res.is_fav;
          this.clicked_url = res.prospect_info?.clicked_url;
          this.engagement_score = res.prospect_info?.scores;
          this.key_expired = res.key_expired;
          this.callHistory = res.call_history;
          console.log('key: ', this.prospectNotes);
          this.integrated_woodpeck_user_id = res.integrated_woodpeck_user_id;
          // this.ruless = res.ruless;
        } else if (res.status == 0) {
          this.common.presentToast(res.message, 'danger');
        } else {
          this.common.presentToast('Whoops something went wrong.', 'danger');
        }
      },
      (err) => {}
    );
  }
  addRemoveFav() {
    const frmData = new FormData();
    frmData.append('id', this.logged_in_user_id);
    if (!this.isEmpty(this.prospect_id)) {
      frmData.append('prospect_id', this.prospect_id);
    } else if (!this.isEmpty(this.prospect_email)) {
      frmData.append('prospect_email', this.prospect_email);
    }
    this.common.presentLoading();
    this.api.post(this.reply+'make_fav_prospect', frmData, '').subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        if (res.status == 1) {
          this.addopp = false;
          if (this.opprtunity_added == 0) {
            this.opprtunity_added = 1;
            this.common.presentToast(
              'Prospect added to Favorites successfully.',
              'success'
            );
            //this.socket.connect();
           // this.socket.emit('send_message', {prospect_status : 'added to opportunities.',user_id:this.logged_in_user_id});
          } else {
            this.opprtunity_added = 0;
            this.common.presentToast(
              'Prospect removed from Favorites successfully.',
              'success'
            );
           // this.socket.connect();
           // this.socket.emit('send_message', {prospect_status : 'removed from opportunities.',user_id:this.logged_in_user_id});
          }
        } else if (res.status == 0) {
          this.common.presentToast(res.message, 'danger');
        } else {
          this.common.presentToast('Whoops something went wrong.', 'danger');
        }
      },
      (err) => {}
    );
  }
  callDialer(number, item) {
    this.common.presentLoading();
    const frmData = new FormData();
    frmData.append('id', this.logged_in_user_id);
    frmData.append('name', item.first_name + ' ' + item.last_name);
    frmData.append('email', item.prospect_email);
    frmData.append('title', item.title);
    frmData.append('company', item.company);
    frmData.append('number', number);
    frmData.append('prospect_id', item.prospect_id);
    this.api.post(this.reply+'save-call-history', frmData, '').subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        if (res.status == 1) {
          this.callNumber
            .callNumber(number, true)
            .then((res) => console.log('Launched dialer!', res))
            .catch((err) => console.log('Error launching dialer', err));
        } else {
          this.common.presentToast('Whoops something went wrong.', 'danger');
        }
      },
      (err) => {}
    );
  }

  isEmpty(val) {
    if (typeof val !== 'undefined' && val) {
      return false;
    } else {
      return true;
    }
  }
  linkedIn(url) {
    if (url) {
      window.location.href = url;
    } else {
      window.location.href =
        'https://www.linkedin.com/search/results/all/?keywords=' +
        this.prospect_info?.first_name +
        '%20' +
        this.prospect_info?.last_name +
        '%20' +
        this.prospect_info?.company +
        '&origin=GLOBAL_SEARCH_HEADER';
    }
  }
}
