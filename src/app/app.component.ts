import { Component, OnInit } from '@angular/core';
import { Platform } from '@ionic/angular';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { ActivatedRoute,Router } from '@angular/router';
import { config } from './config';
import { CommonService } from './common/common.service';
import { ApiService } from './services/api/api.service';
import { GlobalFooService } from './services/globalFooService.service';
import { CallNumber } from '@ionic-native/call-number/ngx';
import { Observable } from 'rxjs/Observable';
import { Deeplinks } from '@ionic-native/deeplinks/ngx';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent implements OnInit {
  hideMe = 0;
  hideMe2 = 0;
  hideMe3 = 0;
  score = 0;
  logged_in_user_id: any;
  logged_in_user_data: any;
  is_logged_in=0;
  teams: any;
  fav_pros_count = 0;
  fav_pros: [];
  total_prospects_count = 0;
  total_prospects: [];
  images_url = config.IMAGES_URL;
  main_web_url = config.MAIN_LINK;
  errors: any = ['', null, undefined];
  public appPages = [
    { title: 'Inbox', url: '/folder/Inbox', icon: 'mail' },
    { title: 'Outbox', url: '/folder/Outbox', icon: 'paper-plane' },
    { title: 'Favorites', url: '/folder/Favorites', icon: 'heart' },
    { title: 'Archived', url: '/folder/Archived', icon: 'archive' },
    { title: 'Trash', url: '/folder/Trash', icon: 'trash' },
    { title: 'Spam', url: '/folder/Spam', icon: 'warning' },
  ];
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  constructor(
    protected deeplinks: Deeplinks,
    private callNumber: CallNumber,
    private globalFooService: GlobalFooService,
    public api: ApiService,
    private common: CommonService,
    private splashScreen: SplashScreen,
    private platform: Platform,
    private statusBar: StatusBar,
    private route: ActivatedRoute,
    public router: Router
  ) {
    this.initializeApp();

    this.callRefreshCode();
    //this.getUpdates().subscribe(new_message => {
     //   if (this.errors.indexOf(new_message) == -1) {           
          // console.log(new_message);
          // const frmData = new FormData();
           // frmData.append('id', this.logged_in_user_id);
            //this.common.presentLoading();
          //  if(this.logged_in_user_id == new_message['user_id']){
              //alert('soket working');
            //   this.api.post('sideteams', frmData, '').subscribe(
            //   (result) => {
            //     var res;
            //     //this.common.stopLoading();
            //     res = result;
            //     if (res.status == 1) {
            //       // console.log(res);
            //       if (this.errors.indexOf(res.allimg) == -1) {
            //         this.teams = res.allimg;
            //         this.fav_pros = res.fav_prospects;

            //         this.fav_pros_count = res.total_fav_count;
            //         this.total_prospects_count = res.totalprosp_count;
            //         this.total_prospects = res.totalprosp;
            //       }
            //     } else {
            //       this.common.presentToast(
            //         'Whoops looks like something went wrong.',
            //         'danger'
            //       );
            //     }
            //   },
            //   (err) => {}
            // );
           // }
            
       // }        
   // });
    this.globalFooService.getObservable().subscribe((data) => {
      if (this.errors.indexOf(data.foo) == -1) {
        this.logged_in_user_data = data.foo.data;
        this.logged_in_user_id = this.logged_in_user_data.id;
        //const frmData = new FormData();
        if (localStorage.getItem('is_logged_in') == 'true') {
          // alert('here');tabs/tab1
          this.is_logged_in = 1;
          
        } else {
          this.is_logged_in = 0;
        }
        // frmData.append('id', this.logged_in_user_id);
        // this.api.post('get_user_setting_details', frmData, '').subscribe(
        //   (result) => {
        //     var res;
        //     res = result;
        //     if (res.status == 1) {
        //       this.logged_in_user_data = res.data;
        //       if (this.errors.indexOf(res.data) == -1) {
        //         if (res.data.show_leaderboard == 1) {
        //           this.hideMe = 1;
        //         }
        //         if (res.data.show_opportunities == 1) {
        //           this.hideMe2 = 1;
        //         }
        //         if (res.data.show_prospects == 1) {
        //           this.hideMe3 = 1;
        //         }
        //       }
        //     } else {
        //       this.common.presentToast(
        //         'Whoops looks like something went wrong.',
        //         'danger'
        //       );
        //     }
        //   },
        //   (err) => {}
        // );
        //this.common.presentLoading();
        // this.api.post('score', frmData, '').subscribe(
        //   (result) => {
        //     var res;

        //     res = result;
        //     if (res.status == 1) {
        //       this.common.stopLoading();

        //       this.score = res.score;
        //     } else {
        //       this.common.presentToast(
        //         'Whoops looks like something went wrong.',
        //         'danger'
        //       );
        //     }
        //   },
        //   (err) => {}
        // );
        // this.api.post('sideteams', frmData, '').subscribe(
        //   (result) => {
        //     var res;

        //     res = result;
        //     if (res.status == 1) {
        //       // console.log(res);
        //       if (this.errors.indexOf(res.allimg) == -1) {
        //         this.teams = res.allimg;
        //         this.fav_pros = res.fav_prospects;

        //         this.fav_pros_count = res.total_fav_count;
        //         this.total_prospects_count = res.totalprosp_count;
        //         this.total_prospects = res.totalprosp;
        //       }
        //     } else {
        //       this.common.presentToast(
        //         'Whoops looks like something went wrong.',
        //         'danger'
        //       );
        //     }
        //   },
        //   (err) => {}
        // );
      }
    });
  }
  goTo(url){
  window.location.href = url;
  }
  getUpdates() {
    // var self = this;
    // let observable = new Observable(observer => {
    //   self.socket.on('rec_message', (data) => {
    //     observer.next(data);
    //   });
    // })
    // return observable;
  }
  callDialer() {
    this.callNumber
      .callNumber('1', true)
      .then((res) => console.log('Launched dialer!', res))
      .catch((err) => console.log('Error launching dialer', err));
  }

  callRefreshCode() {
    this.logged_in_user_id = this.api.decryptData(
      localStorage.getItem('user_token'),
      config.ENC_SALT
    );
    // const frmData = new FormData();
    // frmData.append('id', this.logged_in_user_id);
    // this.api.post('get_user_setting_details', frmData, '').subscribe(
    //   (result) => {
    //     var res;
    //     res = result;
    //     // console.log(res);
    //     if (res.status == 1) {
    //       this.logged_in_user_data = res.data;
    //       if (this.errors.indexOf(res.data) == -1) {
    //         if (res.data.show_leaderboard == 1) {
    //           this.hideMe = 1;
    //         }
    //         if (res.data.show_opportunities == 1) {
    //           this.hideMe2 = 1;
    //         }
    //         if (res.data.show_prospects == 1) {
    //           this.hideMe3 = 1;
    //         }
    //       }
    //     } else {
    //       this.common.presentToast(
    //         'Whoops looks like something went wrong.',
    //         'danger'
    //       );
    //     }
    //   },
    //   (err) => {}
    // );
    //this.common.presentLoading();
    // this.api.post('score', frmData, '').subscribe(
    //   (result) => {
    //     var res;

    //     res = result;
    //     if (res.status == 1) {
    //       this.common.stopLoading();

    //       this.score = res.score;
    //     } else {
    //       this.common.presentToast(
    //         'Whoops looks like something went wrong.',
    //         'danger'
    //       );
    //     }
    //   },
    //   (err) => {}
    // );
    // this.api.post('sideteams', frmData, '').subscribe(
    //   (result) => {
    //     var res;

    //     res = result;
    //     if (res.status == 1) {
    //       // console.log(res);
    //       if (this.errors.indexOf(res.allimg) == -1) {
    //         this.teams = res.allimg;
    //         this.fav_pros = res.fav_prospects;
    //         this.fav_pros_count = res.total_fav_count;
    //         this.total_prospects_count = res.totalprosp_count;
    //         this.total_prospects = res.totalprosp;
    //         console.log('prospect: ', this.fav_pros);
    //       }
    //     } else {
    //       this.common.presentToast(
    //         'Whoops looks like something went wrong.',
    //         'danger'
    //       );
    //     }
    //   },
    //   (err) => {}
    // );
  }

  ngOnInit() {}
  refreshScore() {
    // const frmData = new FormData();
    // frmData.append('id', this.logged_in_user_id);
    // this.common.presentLoading();
    // this.api.post('score', frmData, '').subscribe(
    //   (result) => {
    //     var res;
    //     this.common.stopLoading();
    //     res = result;
    //     if (res.status == 1) {
    //       this.score = res.score;
    //     } else {
    //       this.common.presentToast(
    //         'Whoops looks like something went wrong.',
    //         'danger'
    //       );
    //     }
    //   },
    //   (err) => {}
    // );
  }
  oderList() {
    window.location.href = 'https://peoplelinx.typeform.com/to/eioy4HbF';
  }
  moreFavProspects() {
    // localStorage.setItem('data', 'fav_prospects');
    // localStorage.setItem('title', 'Opportunities');
    // this.api.navCtrl.navigateRoot('/opportunities');
  }
  moreProspects() {
    // localStorage.setItem('data', 'all_prospects');
    // localStorage.setItem('title', 'All Prospects');
    // this.api.navCtrl.navigateRoot('/opportunities');
  }

  hide() {
    // const frmData = new FormData();
    // frmData.append('id', this.logged_in_user_id);
    // frmData.append('data_id', '1');
    // frmData.append('status', '' + this.hideMe + '');
    // this.common.presentLoading();
    // this.api.post('save_collpase_data', frmData, '').subscribe(
    //   (result) => {
    //     var res;
    //     this.common.stopLoading();
    //     res = result;
    //     if (res.status == 1) {
    //       if (this.hideMe == 0) {
    //         this.hideMe = 1;
    //       } else {
    //         this.hideMe = 0;
    //       }
    //     } else {
    //       this.common.presentToast(
    //         'Whoops looks like something went wrong.',
    //         'danger'
    //       );
    //     }
    //   },
    //   (err) => {}
    // );
  }
  hide2() {
    // const frmData = new FormData();
    // frmData.append('id', this.logged_in_user_id);
    // frmData.append('data_id', '2');
    // frmData.append('status', '' + this.hideMe2 + '');
    // this.common.presentLoading();
    // this.api.post('save_collpase_data', frmData, '').subscribe(
    //   (result) => {
    //     var res;
    //     this.common.stopLoading();
    //     res = result;
    //     if (res.status == 1) {
    //       if (this.hideMe2 == 0) {
    //         this.hideMe2 = 1;
    //       } else {
    //         this.hideMe2 = 0;
    //       }
    //     } else {
    //       this.common.presentToast(
    //         'Whoops looks like something went wrong.',
    //         'danger'
    //       );
    //     }
    //   },
    //   (err) => {}
    // );
  }
  hide3() {
    // const frmData = new FormData();
    // frmData.append('id', this.logged_in_user_id);
    // frmData.append('data_id', '3');
    // frmData.append('status', '' + this.hideMe3 + '');
    // this.common.presentLoading();
    // this.api.post('save_collpase_data', frmData, '').subscribe(
    //   (result) => {
    //     var res;
    //     this.common.stopLoading();
    //     res = result;
    //     if (res.status == 1) {
    //       if (this.hideMe3 == 0) {
    //         this.hideMe3 = 1;
    //       } else {
    //         this.hideMe3 = 0;
    //       }
    //     } else {
    //       this.common.presentToast(
    //         'Whoops looks like something went wrong.',
    //         'danger'
    //       );
    //     }
    //   },
    //   (err) => {}
    // );
  }
  initializeApp() {
    this.platform.ready().then(() => {
     this.deeplinks.route({
         '/manage-profile2': 'manage-profile2'
      }).subscribe((match) => {
       
        console.log('Successfully matched route', match);
        if(this.errors.indexOf(match.$args.id) == -1 || this.errors.indexOf(match.$args.pid) == -1){
          if (this.errors.indexOf(match.$args.id) == -1) {
            if (localStorage.getItem('is_logged_in') == 'true') {
              this.is_logged_in = 1;
              this.router.navigate(['/prospect-profile/'+match.$args.id]);
            } else {
              this.router.navigate(['/']);
            }            
          }

          if (this.errors.indexOf(match.$args.pid) == -1) {
            if (localStorage.getItem('is_logged_in') == 'true') {
              this.is_logged_in = 1;
              this.router.navigate(['/reply-prospect-profile/'+match.$args.pid]);
            } else {
              this.router.navigate(['/']);
            }            
          }
        }else{
          if (localStorage.getItem('is_logged_in') == 'true') {
            this.is_logged_in = 1;
            this.router.navigate(['/home']);
          } else {
            this.router.navigate(['/']);
          }  
        }
        
      },
      (nomatch) => {
        // nomatch.$link - the full link data
        console.error('Got a deeplink that didn\'t match', nomatch);
      });
      this.statusBar.styleDefault();
      this.splashScreen.hide();

      if (localStorage.getItem('is_logged_in') == 'true') {
        this.is_logged_in = 1;
        this.router.navigate(['/home']);
      } else {
        this.router.navigate(['/']);
      }
    });
  }

}
