import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonService } from '../common/common.service';
import { ApiService } from '../services/api/api.service';
import { config } from '../config';
import { GlobalFooService } from '../services/globalFooService.service';
import { IonInfiniteScroll } from '@ionic/angular';
import { CallNumber } from '@ionic-native/call-number/ngx';
import { IonSlides } from '@ionic/angular';
import * as moment from 'moment';
import { Router, ActivatedRoute } from '@angular/router';
import { IonicSelectableComponent } from 'ionic-selectable';
import {
  CalendarState,
  DateRangeCalendarPage,
  FilterBtnConstants,
} from './../date-range-calendar/date-range-calendar.page';
import { UIService } from '../services/ui.service';
import { LoggerService } from '../services/logger.service';
import { ModalController } from '@ionic/angular';
class Port {
  public id: number;
  public name: string;
}

@Component({
  selector: 'app-opportunities',
  templateUrl: './opportunities.page.html',
  styleUrls: ['./opportunities.page.scss'],
})
export class OpportunitiesPage implements OnInit {

ports: Port[];
  port: Port;

  @ViewChild(IonInfiniteScroll) infiniteScroll: IonInfiniteScroll;
  @ViewChild('portComponent') portComponent: IonicSelectableComponent;
  images_url = config.IMAGES_URL;
  logged_in_user_data: any;
  main_web_url = config.MAIN_LINK;
  errors: any = ['', null, undefined];
  errors_arr: any = ['', null, undefined,[]];
  data: any = 'fav_prospects';
  title: any = 'Opportunities';
  next_prospects: any;
  activities: any;
  next_activities: any;
  new_event: any;
  sorting: any;
  prospects: any;
  type: any;
  request_url: any;
  hideMe=false;
  call_number: any = '';
  ShowFilter=false;
  ShowFilter2=false;
  campaigns:any;
  startdate:any;
  enddate:any;
  mindate:any;
  mindatestart:any;
  maxdate:any;
  keyword:any;
  first_name:any;
  last_name:any;
  prospect_email:any;
  searchtitle:any;
  company:any;
  phone:any;
  state:any;
  industry:any;
  isDisabled: boolean=true;
  public reply: any ='';
  showReset=false;
    private calendarData: CalendarState = {
    dateFrom: null,
    dateTo: null,
    scrollPosition: 0,
    selectedButtonName: FilterBtnConstants.empthyString,
  };
  dateFrom = moment().clone().subtract(29, 'days');
  dateTo = moment();

  private min_score: any = 0;
  private max_score: any = 0;
  public score_values: any = {};

  public isDateRangeSelected: boolean = false;
  constructor(
    private callNumber: CallNumber,
    public activatedRoute: ActivatedRoute,
    private globalFooService: GlobalFooService,
    public api: ApiService,
    private common: CommonService,
    private router: Router,
    private uiService: UIService,
    private loggerService: LoggerService,
    private modalController: ModalController
  ) {
   this.ports = [];
    this.sorting = 'mostrecent';
    localStorage.setItem('sorting_oppor', this.sorting);
    // this.globalFooService.getObservable().subscribe((data1) => {
    //     if(this.errors.indexOf(data1.page)==-1)
    //     {
    //   }
    // });
    if (activatedRoute.snapshot.parent.routeConfig.path === 'reply-opportunities') {
      this.reply = 'reply-';
    } 
  }
  portChange(event: {
    component: IonicSelectableComponent,
    value: any
  }) {
    this.campaigns = event.value.map(item => item.campaign_id)
    console.log(this.campaigns);
  }
  openDialer(){
    this.call_number = '';
    this.hideMe = !this.hideMe;
  }
  FilterToggle()
  {
  this.ShowFilter  = !this.ShowFilter
  }
  FilterToggle2()
  {
  this.ShowFilter2  = !this.ShowFilter2
  }
  onDateChangeStartdate(event){
    this.enddate = "";
    this.isDisabled = false;
    this.mindatestart = this.startdate;
    // let specificDate = new Date(this.startdate);
    // let dateInISOFormat = specificDate.toISOString().slice(0, 10); Y-m-d format
  }
  search() {
      const frmData = new FormData();
      frmData.append("id", this.logged_in_user_data);
      frmData.append('min_score', this.min_score);
      frmData.append('max_score', this.max_score);   
      this.common.presentLoading();
      if(this.errors.indexOf(this.first_name) == -1)
        frmData.append("first_name", this.first_name);
      if(this.errors.indexOf(this.last_name) == -1)
        frmData.append("last_name", this.last_name);
      if(this.errors.indexOf(this.prospect_email) == -1)  
        frmData.append("prospect_email", this.prospect_email);
      if(this.errors.indexOf(this.searchtitle) == -1)
        frmData.append("title", this.searchtitle);
      if(this.errors.indexOf(this.company) == -1) 
        frmData.append("company", this.company);
      if(this.errors.indexOf(this.keyword) == -1)
        frmData.append("keyword", this.keyword);
      if(this.errors.indexOf(this.phone) == -1)
        frmData.append("phone", this.phone);
      if(this.errors.indexOf(this.state) == -1)
        frmData.append("state", this.state);
      if(this.errors.indexOf(this.industry) == -1)
        frmData.append("industry", this.industry);
      if(this.errors_arr.indexOf(this.campaigns) == -1){
        if(this.campaigns.length >0){
          frmData.append("campaigns",this.campaigns);
        }
      }
      if(this.errors.indexOf(this.startdate) == -1 && this.errors.indexOf(this.enddate) == -1){
        let specificDate = new Date(this.startdate);
        let dateInISOFormat = specificDate.toISOString().slice(0, 10); 
        let specificDate1 = new Date(this.enddate);
        let dateInISOFormat1 = specificDate1.toISOString().slice(0, 10); 
        frmData.append("date_range",dateInISOFormat+' to '+dateInISOFormat1);
      }      
      frmData.append("is_search_submit", '1');
      frmData.append("prospect_sortby", 'rule_id');
      frmData.append("prospect_sortby_val", 'DESC');
      if (this.data == 'all_prospects') {
        frmData.append("type", 'all_prospects');
      } else if (this.data == 'prospect_reached') {
        frmData.append("type", 'prospect_reached');
      } else if (this.data == 'leads_surfaced') {
        frmData.append("type", 'leads_surfaced');
      }
      this.api.post("sorted_prospects", frmData, '').subscribe(
        (result) => {
          this.common.stopLoading();
          this.showReset = true;
          var res;
          res = result;
          if (res.status == 1) {
            this.prospects = res.prospects;
            this.next_prospects = res.next_prospects;
            this.infiniteScroll.disabled = false;
          } else {
            this.common.presentToast("Whoops something went wrong.", "danger");
          }
        },
        (err) => {}
      );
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
  ngOnInit() {}
  ionViewDidEnter() {
    this.data = localStorage.getItem('data');
    this.title = localStorage.getItem('title');
    this.showReset = false;
    this.ShowFilter=false;
    this.ShowFilter2=false;
    this.logged_in_user_data = this.api.decryptData(
      localStorage.getItem('user_token'),
      config.ENC_SALT
    );
    if(this.errors_arr.indexOf(this.campaigns) == -1){
       if(this.campaigns.length >0){
          this.portComponent.clear();
        }
        this.campaigns = [];
    }
    const frmData = new FormData();
    frmData.append('id', this.logged_in_user_data);
    this.common.presentLoading();
    // if (this.data == 'fav_prospects') {
    //   this.request_url = 'favourite-prospects';
    // } else if (this.data == 'all_prospects') {
    //   this.request_url = 'all-prospects-list';
    // } else if (this.data == 'prospect_reached') {
    //   this.request_url = 'all-prospects-reached';
    // } else if (this.data == 'leads_surfaced') {
    //   this.request_url = 'all-leads-scored';
    // } else if (this.data == 'completed_activities') {
    //   this.request_url = 'completed-activities';
    // }
    if (this.data == 'fav_prospects') {
      this.request_url =
        'favourite-prospects?sort=' + localStorage.getItem('sorting_oppor');
    } else if (this.data == 'all_prospects') {
      this.request_url =
        'all-prospects-list?sort=' + localStorage.getItem('sorting_oppor');
    } else if (this.data == 'prospect_reached') {
      this.request_url =
        'all-prospects-reached?sort=' + localStorage.getItem('sorting_oppor');
    } else if (this.data == 'leads_surfaced') {
      this.request_url =
        'all-leads-scored?sort=' + localStorage.getItem('sorting_oppor');
    } else if (this.data == 'completed_activities') {
      this.request_url = this.reply+'completed-activities?sort=' + localStorage.getItem('sorting_oppor');
    }else if (this.data == 'rec_called_activities') {
      this.request_url =
        'rec-called-activities?sort=' + localStorage.getItem('sorting_oppor');
    }
    this.api.post(this.request_url, frmData, '').subscribe(
      (result) => {       
        
        var res;
        res = result;
        if (res.status == 1) {
          console.log(res);
          // this.load_more_url=res.load_more_url;
          if(this.data == 'all_prospects' || this.data == 'prospect_reached' || this.data == 'leads_surfaced'){
            this.ports = res.allCampaigns;
            this.mindate = res.min_start_date;
            this.mindatestart = res.min_start_date;
            this.maxdate = res.max_start_date;
          }
          this.next_prospects = res.next_prospects;
          this.prospects = res.prospects;
          console.log(this.prospects);
          this.type = res.type;
          this.infiniteScroll.disabled = false;
          setTimeout(() => {
            this.common.stopLoading();
          }, 500);
          
          // this.page = '2';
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
   completeActivity(woodpecktbleid, index) {
    const frmData = new FormData();
    frmData.append("user_id", this.logged_in_user_data);
    frmData.append("id", "0");
    frmData.append("woodpeck_id", woodpecktbleid);
    this.common.presentLoading();
    this.api.post("mark_complete_prospects", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        if (res.status == 1) {
          
          this.common.presentToast(
            "Prospect has been marked completed successfully!",
            "success"
          );
          this.prospects.splice(index, 1);
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger");
        }
      },
      (err) => {}
    );
  }
  doneSorting($event: any) {
    this.showReset = false;
    this.ShowFilter = false;
    this.ShowFilter2 = false;
    this.isDateRangeSelected = false;
    this.min_score = 0;
    this.max_score = 0;
    localStorage.setItem('sorting_oppor', this.sorting);
    if(this.errors.indexOf(this.first_name) == -1)
      this.first_name = "";
    if(this.errors.indexOf(this.last_name) == -1)
      this.last_name = "";
    if(this.errors.indexOf(this.prospect_email) == -1)  
      this.prospect_email = "";
    if(this.errors.indexOf(this.searchtitle) == -1)
      this.searchtitle = "";
    if(this.errors.indexOf(this.company) == -1) 
      this.company = "";
    if(this.errors.indexOf(this.keyword) == -1)
      this.keyword = "";
    if(this.errors.indexOf(this.phone) == -1)
      this.phone = "";
    if(this.errors.indexOf(this.state) == -1)
      this.state = "";
    if(this.errors.indexOf(this.industry) == -1)
      this.industry = "";
    if(this.errors_arr.indexOf(this.campaigns) == -1){
       if(this.campaigns.length >0){
          this.portComponent.clear();
        }
        this.campaigns = [];
    }
     
    if(this.errors.indexOf(this.startdate) == -1){
      this.startdate = "";
    }
    if(this.errors.indexOf(this.enddate) == -1){
      this.enddate = "";
    }
    const frmData = new FormData();
    frmData.append('id', this.logged_in_user_data);
    this.common.presentLoading();

    if (this.data == 'fav_prospects') {
      this.request_url =
        'favourite-prospects?sort=' + localStorage.getItem('sorting_oppor');
    } else if (this.data == 'all_prospects') {
      this.request_url =
        'all-prospects-list?sort=' + localStorage.getItem('sorting_oppor');
    } else if (this.data == 'prospect_reached') {
      this.request_url =
        'all-prospects-reached?sort=' + localStorage.getItem('sorting_oppor');
    } else if (this.data == 'leads_surfaced') {
      this.request_url =
        'all-leads-scored?sort=' + localStorage.getItem('sorting_oppor');
    } else if (this.data == 'completed_activities') {
      this.request_url =
        'completed-activities?sort=' + localStorage.getItem('sorting_oppor');
    }else if (this.data == 'rec_called_activities') {
      this.request_url =
        'rec-called-activities?sort=' + localStorage.getItem('sorting_oppor');
    }
    this.api.post(this.request_url, frmData, '').subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        if (res.status == 1) {
          console.log(res);
          // this.load_more_url=res.load_more_url;
          this.next_prospects = res.next_prospects;
          this.prospects = res.prospects;
          this.type = res.type;
          this.infiniteScroll.disabled = false;
          // this.page = '2';
        } else {
          this.common.presentToast('Whoops something went wrong.', 'danger');
        }
      },
      (err) => {}
    );
  }

  loadData(event) {
    this.new_event = event;
    if (this.next_prospects > this.prospects.length) {
      setTimeout(() => {
        //console.log('Done');
        event.target.complete();
        this.common.presentLoading();
        const frmData = new FormData();
        frmData.append('id', this.logged_in_user_data);
        frmData.append('skip', this.prospects.length);
        frmData.append('min_score', this.min_score);
        frmData.append('max_score', this.max_score);
        frmData.append('type', this.type);
        if(this.errors.indexOf(this.first_name) == -1)
          frmData.append("first_name", this.first_name);
        if(this.errors.indexOf(this.last_name) == -1)
          frmData.append("last_name", this.last_name);
        if(this.errors.indexOf(this.prospect_email) == -1)  
          frmData.append("prospect_email", this.prospect_email);
        if(this.errors.indexOf(this.searchtitle) == -1)
          frmData.append("title", this.searchtitle);
        if(this.errors.indexOf(this.company) == -1) 
          frmData.append("company", this.company);
        if(this.errors.indexOf(this.keyword) == -1)
          frmData.append("keyword", this.keyword);
        if(this.errors.indexOf(this.phone) == -1)
          frmData.append("phone", this.phone);
        if(this.errors.indexOf(this.state) == -1)
          frmData.append("state", this.state);
        if(this.errors.indexOf(this.industry) == -1)
          frmData.append("industry", this.industry);
        if(this.errors_arr.indexOf(this.campaigns) == -1)
          frmData.append("campaigns",this.campaigns);
        if(this.errors.indexOf(this.startdate) == -1 && this.errors.indexOf(this.enddate) == -1){
          let specificDate = new Date(this.startdate);
          let dateInISOFormat = specificDate.toISOString().slice(0, 10); 
          let specificDate1 = new Date(this.enddate);
          let dateInISOFormat1 = specificDate1.toISOString().slice(0, 10); 
          frmData.append("date_range",dateInISOFormat+' to '+dateInISOFormat1);
        }      
        if(this.showReset == true){
          frmData.append("is_search_submit", '1');
          frmData.append("prospect_sortby", 'rule_id');
          frmData.append("prospect_sortby_val", 'DESC');
        }
        var loadmore_url = this.reply+'load-more-prospects?sort=' + this.sorting;
        this.api.post(loadmore_url, frmData, '').subscribe(
          (result) => {
            this.common.stopLoading();
            var res;
            res = result;
            if (res.status == 1) {
              if (res.prospects.length > 0) {
                this.prospects = this.prospects.concat(res.prospects);
                this.next_prospects = res.next_prospects;
                if (res.next_prospects == this.prospects.length) {
                  event.target.disabled = true;
                }
              }
            } else {
              this.common.presentToast(
                'Whoops something went wrong.',
                'danger'
              );
            }
          },
          (err) => {}
        );
      }, 500);
    } else {
      event.target.disabled = true;
    }
  }

  // ionViewWillLeave() {
  //   console.log("the length: ", this.prospects.length);
  //   console.log("next: ", this.next_prospects);
  // }

  callDialer(number, item) {
    this.common.presentLoading();
    const frmData = new FormData();
    frmData.append('id', this.logged_in_user_data);
    frmData.append('name', item.first_name + ' ' + item.last_name);
    frmData.append('email', item.prospect_email);
    frmData.append('title', item.title);
    frmData.append('company', item.company);
    frmData.append('number', number);
    frmData.append('prospect_id', item.prospect_id);
    this.api.post('save-call-history', frmData, '').subscribe(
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

  goToLinkedin(url) {
    window.location.href = url;
  }
  goToLinkedinUrl(url) {
    window.location.href =
      'https://www.linkedin.com/search/results/all/?keywords=' +
      url.first_name +
      '%20' +
      url.last_name +
      '%20' +
      url.company +
      '&origin=GLOBAL_SEARCH_HEADER';
  }
   slideOptions = {
    slidesPerView: 1,
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: false,
    },
    on: {
      beforeInit() {
        const swiper = this;

        swiper.classNames.push(
          `${swiper.params.containerModifierClass}coverflow`
        );
        swiper.classNames.push(`${swiper.params.containerModifierClass}3d`);

        swiper.params.watchSlidesProgress = true;
        swiper.originalParams.watchSlidesProgress = true;
      },
      setTranslate() {
        const swiper = this;
        const {
          width: swiperWidth,
          height: swiperHeight,
          slides,
          $wrapperEl,
          slidesSizesGrid,
          $,
        } = swiper;
        const params = swiper.params.coverflowEffect;
        const isHorizontal = swiper.isHorizontal();
        const transform$$1 = swiper.translate;
        const center = isHorizontal
          ? -transform$$1 + swiperWidth / 2
          : -transform$$1 + swiperHeight / 2;
        const rotate = isHorizontal ? params.rotate : -params.rotate;
        const translate = params.depth;
        // Each slide offset from center
        for (let i = 0, length = slides.length; i < length; i += 1) {
          const $slideEl = slides.eq(i);
          const slideSize = slidesSizesGrid[i];
          const slideOffset = $slideEl[0].swiperSlideOffset;
          const offsetMultiplier =
            ((center - slideOffset - slideSize / 2) / slideSize) *
            params.modifier;

          let rotateY = isHorizontal ? rotate * offsetMultiplier : 0;
          let rotateX = isHorizontal ? 0 : rotate * offsetMultiplier;
          // var rotateZ = 0
          let translateZ = -translate * Math.abs(offsetMultiplier);

          let translateY = isHorizontal ? 0 : params.stretch * offsetMultiplier;
          let translateX = isHorizontal ? params.stretch * offsetMultiplier : 0;

          // Fix for ultra small values
          if (Math.abs(translateX) < 0.001) translateX = 0;
          if (Math.abs(translateY) < 0.001) translateY = 0;
          if (Math.abs(translateZ) < 0.001) translateZ = 0;
          if (Math.abs(rotateY) < 0.001) rotateY = 0;
          if (Math.abs(rotateX) < 0.001) rotateX = 0;

          const slideTransform = `translate3d(${translateX}px,${translateY}px,${translateZ}px)  rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

          $slideEl.transform(slideTransform);
          $slideEl[0].style.zIndex =
            -Math.abs(Math.round(offsetMultiplier)) + 1;
          if (params.slideShadows) {
            // Set shadows
            let $shadowBeforeEl = isHorizontal
              ? $slideEl.find('.swiper-slide-shadow-left')
              : $slideEl.find('.swiper-slide-shadow-top');
            let $shadowAfterEl = isHorizontal
              ? $slideEl.find('.swiper-slide-shadow-right')
              : $slideEl.find('.swiper-slide-shadow-bottom');
            if ($shadowBeforeEl.length === 0) {
              $shadowBeforeEl = swiper.$(
                `<div class="swiper-slide-shadow-${
                  isHorizontal ? 'left' : 'top'
                }"></div>`
              );
              $slideEl.append($shadowBeforeEl);
            }
            if ($shadowAfterEl.length === 0) {
              $shadowAfterEl = swiper.$(
                `<div class="swiper-slide-shadow-${
                  isHorizontal ? 'right' : 'bottom'
                }"></div>`
              );
              $slideEl.append($shadowAfterEl);
            }
            if ($shadowBeforeEl.length)
              $shadowBeforeEl[0].style.opacity =
                offsetMultiplier > 0 ? offsetMultiplier : 0;
            if ($shadowAfterEl.length)
              $shadowAfterEl[0].style.opacity =
                -offsetMultiplier > 0 ? -offsetMultiplier : 0;
          }
        }

        // Set correct perspective for IE10
        if (
          swiper.support.pointerEvents ||
          swiper.support.prefixedPointerEvents
        ) {
          const ws = $wrapperEl[0].style;
          ws.perspectiveOrigin = `${center}px 50%`;
        }
      },
      setTransition(duration) {
        const swiper = this;
        swiper.slides
          .transition(duration)
          .find(
            '.swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left'
          )
          .transition(duration);
      },
    },
  };

  public async openCalendar(): Promise<void> {
    try {
      const modal = await this.modalController.create({
        component: DateRangeCalendarPage,
        componentProps: {
          previousState: this.calendarData,
        },
      });
      await modal.present().then(() => {});
      modal.onDidDismiss().then((data: any) => {
        if (!data.data) {
          return;
        }
        this.calendarData = data.data['calendarData'];
        if (this.calendarData.dateFrom && this.calendarData.dateTo) {
          console.log('this.calendarData.dateFrom && this.calendarData.dateTo');
          this.isDateRangeSelected = true;
          this.dateFrom = this.calendarData.dateFrom;
          this.dateTo = this.calendarData.dateTo;

          this.startdate = moment(this.calendarData.dateFrom).format(
            'YYYY-MM-DD'
          );
          this.enddate = moment(this.calendarData.dateTo).format('YYYY-MM-DD');
        }
      });
    } catch (err) {
      this.loggerService.error(`OpportunitiesPage->openCalendar():err`, err);
    }
  }

  public async setScore($event: any): Promise<void> {
    try {
      this.min_score = $event.detail.value.lower;
      this.max_score = $event.detail.value.upper;
    } catch (err) {
      console.log('Score range error', err);
    }
  }
}
