import { FunctionComponent, useState, useEffect } from 'react';
import {
  Dimensions,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import ButtonLinear from '../../components/global/ButtonLinear';
import { useNavigation } from '@react-navigation/native';
import Purchases, { CustomerInfo, PurchasesOffering, PurchasesPackage } from 'react-native-purchases';

// Configuración de RevenueCat
const API_KEYS = {
  apple: 'appl_QGNqCMXCiiLqSYuPzSGeFkEFPnz',
  google: 'your_google_api_key',
};

const SubscriptionScreen: FunctionComponent = () => {
  const navigation = useNavigation();
  const [offerings, setOfferings] = useState<PurchasesOffering | null>(null);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Inicializar RevenueCat
  useEffect(() => {
    const initPurchases = async () => {
      try {
        Purchases.setDebugLogsEnabled(true);
        await Purchases.configure({
          apiKey: Platform.OS === 'ios' ? API_KEYS.apple : API_KEYS.google,
        });

        const [customerInfo, offerings] = await Promise.all([
          Purchases.getCustomerInfo(),
          Purchases.getOfferings()
        ]);

        setCustomerInfo(customerInfo);
        setOfferings(offerings.current);
      } catch (error) {
        console.error('Error configuring Purchases:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initPurchases();

    const listener = Purchases.addCustomerInfoUpdateListener(setCustomerInfo);
   // return () => listener.remove();
  }, []);

  // Manejar compra
  const handlePurchase = async (pkg: PurchasesPackage) => {
    try {
      setIsLoading(true);
      const { customerInfo } = await Purchases.purchasePackage(pkg);
      
      if (customerInfo.entitlements.active.pro) {
        navigation.navigate('Home' as never);
      }
    } catch (error) {
      if (!(error as { userCancelled: boolean }).userCancelled) {
        console.error('Purchase error:', error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Restaurar compras
  const restorePurchases = async () => {
    try {
      setIsLoading(true);
      const customerInfo = await Purchases.restorePurchases();
      
      if (customerInfo.entitlements.active.pro) {
        navigation.navigate('Home' as never);
      } else {
        alert('No active subscription found.');
      }
    } catch (error) {
      console.error('Restore error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#F36E46" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.ScrollView}>
        {/* Hero Section */}
        <ImageBackground
          source={require('../../assets/imgs/PortadaSucription.png')}
          style={styles.heroSection}>
          <Text style={styles.heroTitle}>
            <Text style={styles.OrangeText}>HI</Text>GH IS{'\n'}THE LIMIT
          </Text>
          <View style={styles.CardTraslucid}>
            <Text style={styles.heroSubtitle}>UNLIMITED CONTENT</Text>
            <Text style={styles.heroDescription}>
              Get <Text style={styles.OrangeText}>ALL</Text> Workout and Drills {'\n'} 
              Unlimited Access to <Text style={styles.OrangeText}>JumpAI</Text> {'\n'} 
              <Text style={styles.OrangeText}>PRO</Text> Users get no Ads
            </Text>
            
            {/* Mostrar precios dinámicos */}
            {offerings?.availablePackages.map((pkg) => (
              <View style={styles.buttonViewTop}>
              <ButtonLinear
                key={pkg.identifier}
                text={`Subscribe (${pkg.product.priceString})`}
                colors={['#F36E46', '#FF563D']}
                width={'60%'}
                height={50}
                borderRadius={10}
                textSize={20}
                onPress={() => handlePurchase(pkg)}
                disabled={isLoading}
                style={{ marginVertical: 20, marginTop:10}}
              />
            </View>
            ))}
          </View>
        </ImageBackground>

        {/* Features Section */}
        <View style={styles.featureSection}>
          <Text style={styles.pricingTitle}>
            JumpHI <Text style={styles.OrangeText}>PRO</Text> is recommended for {'\n'} 
            players who are serious about {'\n'}
            consistent training and reaching {'\n'} their goals.
          </Text>
          
          {/* ... (tus feature cards existentes) ... */}
          <View style={styles.featureCard}>
            <View style={styles.featureImage}>
              <Image
                source={require('../../assets/imgs/TableSuscription2.png')}
                style={styles.ImageContent}
              />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>
                PROFESSIONAL COACH AND HEIGH LEVEL ATHLETES
              </Text>
              <Text style={styles.featureDescription}>
                Access to training with high-level coaches and get guidance from
                experts
              </Text>
            </View>
          </View>
          <View style={styles.featureCard}>
            <View style={styles.featureImage}>
              <Image
                source={require('../../assets/imgs/TableSuscription1.png')}
                style={styles.ImageContent}
              />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>TRAIN LIKE A PRO</Text>
              <Text style={styles.featureDescription}>
                Access exclusive pro training routines tha help you skills,
                fitness, and mindset
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureImage}>
              <Image
                source={require('../../assets/imgs/TableSuscription3.png')}
                style={styles.ImageContent}
              />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>
                MAINTAIN YOUR PRODILE HEALTH
              </Text>
              <Text style={styles.featureDescription}>
                Track perfomarmance, share progress, and stay focuse on your
                goals
              </Text>
            </View>
          </View>
        </View>

        

        {/* Pricing Section */}
        <View style={styles.pricingSection}>
          <Text style={styles.pricingTitle}>
            Unlock your potential with {'\n'} JumpHi <Text style={styles.OrangeText}>PRO</Text>
          </Text>

          <View style={styles.pricingGrid}>
            {/* ... (tus filas de características existentes) ... */}
            <View style={styles.pricingGrid}>
            <View style={styles.pricingRow}>
              <Text style={styles.featureText}> Training Platform</Text>
              <View style={styles.checkContainer}>
                <Text style={styles.checkMark}>✅</Text>
                <Text style={styles.checkMark}>✅</Text>
              </View>
            </View>
            <View style={styles.pricingRow}>
              <Text style={styles.featureText}>
                All Training Drills and Excercises
              </Text>
              <View style={styles.checkContainer}>
                <Text style={styles.checkMark}>✅</Text>
                <Text style={styles.checkMark}>✅</Text>
              </View>
            </View>
            <View style={styles.pricingRow}>
              <Text style={styles.featureText}>JumpAI</Text>
              <View style={styles.checkContainer}>
                <Text style={styles.checkMark}>✅</Text>
                <Text style={styles.checkMark}>✅</Text>
              </View>
            </View>
            <View style={styles.pricingRow}>
              <Text style={styles.featureText}>Mentality Lessons</Text>
              <View style={styles.checkContainer}>
                <Text style={styles.checkMark}>✅</Text>
                <Text style={styles.checkMark}>✅</Text>
              </View>
            </View>
            <View style={styles.pricingRow}>
              <Text style={styles.featureText}>Ad Free</Text>
              <View style={styles.checkContainer}>
                <Text style={styles.checkMark}>✅</Text>
                <Text style={styles.checkMark}>✅</Text>
              </View>
            </View>
            </View>
            {/* Botón de suscripción */}
            <View style={styles.buttonsView}>
            {offerings?.availablePackages.map((pkg) => (
              <ButtonLinear
                key={pkg.identifier}
                text={`${pkg.packageType === 'MONTHLY' ? 'Monthly' : 'Yearly'} - ${pkg.product.priceString}`}
                colors={['#F36E46', '#FF563D']}
                width={'40%'}
                height={50}
                borderRadius={10}
                textSize={20}
                onPress={() => handlePurchase(pkg)}
                disabled={isLoading}
                style={{ marginVertical: 30, alignSelf: 'center', marginHorizontal: 10 }}
              />
            ))}
            </View>

            {/* Botón para restaurar compras */}
            <TouchableOpacity
              onPress={restorePurchases}
              style={{ alignItems: 'center', marginTop: 20 }}>
              <Text style={{ textAlign: 'center' }}>
                <Text style={styles.OrangeText}>Restore Purchases</Text>
              </Text>
            </TouchableOpacity>

            {/* Botón "No Thanks" */}
            <TouchableOpacity
              onPress={() => navigation.navigate('Home' as never)}
              style={{ alignItems: 'center', marginTop: 20 }}>
              <Text style={{ textAlign: 'center' }}>
                <Text style={styles.OrangeText}>No, Thanks</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Mantén tus estilos existentes exactamente igual
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ScrollView: {
    flex: 1,
  },
  heroSection: {
    padding: 20,
    marginHorizontal: 20,
    height: Dimensions.get('window').height / 1.3,
    justifyContent: 'center',
  },
  buttonViewTop: {
    justifyContent: 'space-between',
    marginTop: 20,

  },
  buttonsView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  heroTitle: {
    fontSize: 60,
    marginTop: -70,
    marginBottom: 70,
    fontFamily: 'BarlowCondensed-BoldItalic',
    color: '#fff',
    alignContent: 'center',
    textAlign: 'center',
    letterSpacing: 10,
  },
  CardTraslucid: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    marginTop: 100,
  },
  heroSubtitle: {
    fontSize: 25,
    marginBottom: 20,
    color: '#F36E46',
    textAlign: 'center',
    fontFamily: 'BarlowCondensed-SemiBold',
    letterSpacing: 5,
  },
  heroDescription: {
    fontSize: 16,
    marginBottom: 20,
    color: '#fff',
    textAlign: 'center',
    fontFamily: 'BarlowCondensed-Regular',
    letterSpacing: 5,
  },
  OrangeText: {
    color: '#F36E46',
  },
  featureSection: {
    padding: 20,
    height: Dimensions.get('window').height / 1.5,
  },
  featureCard: {
    flexDirection: 'row',
    marginBottom: 20,
    padding: 15,
    borderRadius: 10,
    borderColor: '#F36E46',
    borderWidth: 0.5,
  },
  featureImage: {
    width: 70,
    height: 70,
    borderRadius: 25,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  ImageContent: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    marginTop: 10,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
  },
  pricingSection: {
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  pricingTitle: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'BarlowCondensed-Italic',
    fontWeight: '400',
  },
  pricingGrid: {
    backgroundColor: '#f8f8f8',
    padding: 20,
    borderRadius: 10,
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderColor: '#F36E46',
    borderWidth: 0.5,
  },
  featureText: {
    fontSize: 14,
    fontFamily: 'BarlowCondensed-Regular',
    marginVertical: 10,
  },
  checkContainer: {
    flexDirection: 'row',
    fontSize: 18,
    fontWeight: 'bold',
  },
  checkMark: {
    color: '#00C853',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default SubscriptionScreen;