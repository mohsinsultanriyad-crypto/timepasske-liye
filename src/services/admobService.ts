import { 
  AdMob, 
  BannerAdOptions, 
  BannerAdSize, 
  BannerAdPosition, 
  AdOptions, 
  RewardAdOptions
} from '@capacitor-community/admob';

// Ad Unit IDs provided by user
const AD_UNITS = {
  BANNER: 'ca-app-pub-2807579557491422/9129287342',
  INTERSTITIAL: 'ca-app-pub-2807579557491422/8459203509',
  REWARDED_INTERSTITIAL: 'ca-app-pub-2807579557491422/4575798811',
  REWARDED: 'ca-app-pub-2807579557491422/3262717147',
  NATIVE_ADVANCED: 'ca-app-pub-2807579557491422/8790521784',
  APP_OPEN: 'ca-app-pub-2807579557491422/7477440110'
};

export class AdMobService {
  static async initialize() {
    try {
      await AdMob.initialize({
        testingDevices: [], 
        initializeForTesting: false,
      });
      console.log('AdMob Initialized');
    } catch (e) {
      console.error('AdMob Initialization failed', e);
    }
  }

  static async showBanner() {
    const options: BannerAdOptions = {
      adId: AD_UNITS.BANNER,
      adSize: BannerAdSize.BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
    };
    try {
      await AdMob.showBanner(options);
    } catch (e) {
      console.error('Show Banner failed', e);
    }
  }

  static async hideBanner() {
    try {
      await AdMob.hideBanner();
    } catch (e) {
      console.error('Hide Banner failed', e);
    }
  }

  static async showInterstitial() {
    const options: AdOptions = {
      adId: AD_UNITS.INTERSTITIAL,
    };
    try {
      await AdMob.prepareInterstitial(options);
      await AdMob.showInterstitial();
    } catch (e) {
      console.error('Show Interstitial failed', e);
    }
  }

  static async showRewarded() {
    const options: RewardAdOptions = {
      adId: AD_UNITS.REWARDED,
    };
    try {
      await AdMob.prepareRewardVideoAd(options);
      const reward = await AdMob.showRewardVideoAd();
      return reward;
    } catch (e) {
      console.error('Show Rewarded failed', e);
      return null;
    }
  }

  static async showRewardedInterstitial() {
    const options: RewardAdOptions = {
      adId: AD_UNITS.REWARDED_INTERSTITIAL,
    };
    try {
      await AdMob.prepareRewardVideoAd(options);
      const reward = await AdMob.showRewardVideoAd();
      return reward;
    } catch (e) {
      console.error('Show Rewarded Interstitial failed', e);
      return null;
    }
  }

  static async showAppOpenAd() {
    // App Open ads often use a different method or are handled natively
    // For now we log it as the plugin support varies by version
    console.log('App Open Ad requested for ID:', AD_UNITS.APP_OPEN);
  }
}
