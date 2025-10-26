import { useState } from 'react';
import { ScrollView, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from 'ui/Button';
import { Input } from 'ui/Input';
import { Toggle } from 'ui/Toggle';
import { Card } from 'ui/Card';
import { Badge } from 'ui/Badge';
import { BottomSheet } from 'ui/BottomSheet';
import { Select } from 'ui/Select';
import { Modal } from 'ui/Modal';
import { OTPInput } from 'ui/OTPInput';
import { Checkbox } from 'ui/Checkbox';
import { DatePicker } from 'ui/DatePicker';
import { Alert } from 'ui/Alert';
import { Progress } from 'ui/Progress';
import { Drawer } from 'ui/Drawer';
import { BottomNavBar } from 'ui/BottomNavBar';
import { useTheme } from 'ui/Theme/useTheme';
import { useToaster } from 'ui/Toaster/ToasterContext';
import { SafeAreaView } from 'react-native-safe-area-context';
const UIList = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const toaster = useToaster();
  const [loading, setLoading] = useState(false);
  const [bottomSheetVisible, setBottomSheetVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [leftDrawerVisible, setLeftDrawerVisible] = useState(false);
  const [rightDrawerVisible, setRightDrawerVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCountry, setSelectedCountry] = useState<string | number>('');
  const [selectedCity, setSelectedCity] = useState<string | number>('');
  const [otpValue, setOtpValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [birthDate, setBirthDate] = useState<Date | undefined>(undefined);
  const [meetingDate, setMeetingDate] = useState<Date | undefined>(new Date());

  const handleButtonPress = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      {/* Header with hamburger menu */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.border,
          backgroundColor: theme.colors.background,
        }}>
        <TouchableOpacity
          onPress={() => setLeftDrawerVisible(true)}
          activeOpacity={0.7}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{
            padding: 8,
          }}>
          <Ionicons name="menu" size={28} color={theme.colors.text} />
        </TouchableOpacity>

        <Text
          style={{
            color: theme.colors.text,
            fontSize: theme.typography.fontSizes.xl,
            fontWeight: theme.typography.fontWeights.bold,
          }}>
          UI Components
        </Text>

        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingVertical: 20,
          paddingHorizontal: 20,
          gap: 20,
        }}>
        <Toggle value={isDark} onValueChange={toggleTheme} label="Dark Mode" size="lg" />

        <Card variant="outlined">
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.md,
            }}>
            Input Components
          </Text>
          <Input placeholder="Email" label="Email Address" />
          <View style={{ height: theme.spacing.md }} />
          <Input placeholder="Password" label="Password" secureTextEntry />
          <View style={{ height: theme.spacing.md }} />
          <Input
            search
            placeholder="Search anything..."
            value={searchValue}
            onChangeText={setSearchValue}
            onClear={() => setSearchValue('')}
          />
        </Card>

        <Card variant="outlined">
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.sm,
            }}>
            Buttons
          </Text>
          <View style={{ height: theme.spacing.sm }} />
          <Button
            variant="primary"
            loading={loading}
            onPress={handleButtonPress}
            style={{ marginVertical: 8 }}>
            Sign Up
          </Button>
          <Button
            variant="secondary"
            loading={loading}
            onPress={handleButtonPress}
            style={{ marginVertical: 8 }}>
            Sign Up
          </Button>
          <Button
            variant="outline"
            loading={loading}
            onPress={handleButtonPress}
            style={{ marginVertical: 8 }}>
            Sign Up
          </Button>
        </Card>
        <Card variant="outlined">
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.md,
            }}>
            Checkboxes
          </Text>

          <Checkbox
            value={termsAccepted}
            onValueChange={setTermsAccepted}
            label="I accept the terms and conditions"
          />
          <View style={{ height: theme.spacing.md }} />

          <Checkbox
            value={newsletterSubscribed}
            onValueChange={setNewsletterSubscribed}
            label="Subscribe to newsletter"
          />
          <View style={{ height: theme.spacing.md }} />

          <Checkbox
            value={rememberMe}
            onValueChange={setRememberMe}
            label="Remember me"
            size="sm"
          />
          <View style={{ height: theme.spacing.md }} />

          <View style={{ flexDirection: 'row', gap: theme.spacing.md, alignItems: 'center' }}>
            <Checkbox value={true} onValueChange={() => {}} size="sm" label="Small" />
            <Checkbox value={true} onValueChange={() => {}} size="md" label="Medium" />
            <Checkbox value={true} onValueChange={() => {}} size="lg" label="Large" />
          </View>

          <View style={{ height: theme.spacing.md }} />

          <Checkbox value={false} onValueChange={() => {}} label="Disabled checkbox" disabled />
        </Card>

        <Card variant="outlined">
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.md,
            }}>
            Date Pickers
          </Text>

          <DatePicker
            label="Birth Date"
            placeholder="Select your birth date"
            value={birthDate}
            onValueChange={setBirthDate}
            maxDate={new Date()}
          />
        </Card>

        <Card>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.md,
            }}>
            OTP Input
          </Text>
          <OTPInput
            label="Enter verification code"
            value={otpValue}
            onChangeText={setOtpValue}
            length={6}
          />
          <View style={{ height: theme.spacing.sm }} />
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.fontSizes.sm,
              textAlign: 'center',
            }}>
            Current value: {otpValue || 'Empty'}
          </Text>
        </Card>

        <Card>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.md,
            }}>
            Select Components
          </Text>
          <Select
            label="Country"
            placeholder="Select your country"
            value={selectedCountry}
            onValueChange={setSelectedCountry}
            options={[
              { label: 'United States', value: 'us' },
              { label: 'United Kingdom', value: 'uk' },
              { label: 'Germany', value: 'de' },
              { label: 'France', value: 'fr' },
              { label: 'Turkey', value: 'tr' },
              { label: 'Japan', value: 'jp' },
              { label: 'Australia', value: 'au' },
              { label: 'Canada', value: 'ca' },
              { label: 'India', value: 'in' },
              { label: 'Brazil', value: 'br' },
              { label: 'Mexico', value: 'mx' },
              { label: 'Argentina', value: 'ar' },
              { label: 'South Africa', value: 'za' },
              { label: 'Egypt', value: 'eg' },
              { label: 'Nigeria', value: 'ng' },
              { label: 'Kenya', value: 'ke' },
              { label: 'South Korea', value: 'kr' },
              { label: 'Indonesia', value: 'id' },
              { label: 'Philippines', value: 'ph' },
              { label: 'Thailand', value: 'th' },
              { label: 'Vietnam', value: 'vn' },
              { label: 'Malaysia', value: 'my' },
            ]}
          />
          <View style={{ height: theme.spacing.md }} />
          <Select
            label="City"
            placeholder="Select your city"
            value={selectedCity}
            onValueChange={setSelectedCity}
            options={[
              { label: 'New York', value: 1 },
              { label: 'London', value: 2 },
              { label: 'Berlin', value: 3 },
              { label: 'Paris', value: 4 },
              { label: 'Istanbul', value: 5 },
              { label: 'Tokyo', value: 6 },
            ]}
          />
        </Card>

        <Card variant="elevated">
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.sm,
            }}>
            Elevated Card
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.fontSizes.md,
            }}>
            This card has shadow elevation
          </Text>
        </Card>

        <Card variant="filled" padding="lg">
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.sm,
            }}>
            Filled Card
          </Text>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.fontSizes.md,
            }}>
            This card has a filled background
          </Text>
        </Card>

        <Card>
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.md,
            }}>
            Badges
          </Text>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
            <Badge variant="info">Info</Badge>
          </View>

          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: theme.spacing.sm,
              marginTop: theme.spacing.md,
            }}>
            <Badge variant="primary" outlined>
              Outlined
            </Badge>
            <Badge variant="success" outlined>
              Success
            </Badge>
            <Badge variant="error" outlined>
              Error
            </Badge>
          </View>

          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: theme.spacing.sm,
              marginTop: theme.spacing.md,
              alignItems: 'center',
            }}>
            <Badge size="sm" variant="info">
              Small
            </Badge>
            <Badge size="md" variant="info">
              Medium
            </Badge>
            <Badge size="lg" variant="info">
              Large
            </Badge>
          </View>
        </Card>
        <Card variant="outlined">
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.md,
            }}>
            Alerts (Inline)
          </Text>

          <Alert
            message="Your password must be at least 8 characters long and contain uppercase letters."
            variant="error"
          />
          <View style={{ height: theme.spacing.sm }} />

          <Alert message="Your changes have been saved successfully!" variant="success" />
          <View style={{ height: theme.spacing.sm }} />

          <Alert
            message="Please review your information before submitting the form."
            variant="warning"
          />
          <View style={{ height: theme.spacing.sm }} />

          <Alert
            message="You can change these settings anytime from your profile page."
            variant="info"
            showCloseButton={false}
          />
        </Card>

        <Card variant="outlined">
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.md,
            }}>
            Toasts (Pop-up Notifications)
          </Text>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: theme.spacing.sm,
            }}>
            <Button
              variant="primary"
              onPress={() => toaster.success('Operation completed successfully!')}
              style={{
                flex: 1,
                minWidth: '48%',
                backgroundColor: theme.colors.success,
              }}
              textStyle={{ fontSize: theme.typography.fontSizes.sm }}
              fullWidth={false}>
              Success Toast
            </Button>

            <Button
              variant="secondary"
              onPress={() => toaster.error('Something went wrong. Please try again.')}
              style={{
                flex: 1,
                minWidth: '48%',
                backgroundColor: theme.colors.error,
              }}
              textStyle={{ fontSize: theme.typography.fontSizes.sm }}
              fullWidth={false}>
              Error Toast
            </Button>

            <Button
              variant="secondary"
              onPress={() => toaster.warning('Something went wrong. Please try again.')}
              style={{
                flex: 1,
                minWidth: '48%',
                backgroundColor: theme.colors.warning,
              }}
              textStyle={{ fontSize: theme.typography.fontSizes.sm }}
              fullWidth={false}>
              Warning Toast
            </Button>

            <Button
              variant="secondary"
              onPress={() => toaster.info('New update available!')}
              style={{
                flex: 1,
                minWidth: '48%',
                backgroundColor: theme.colors.info,
              }}
              textStyle={{ fontSize: theme.typography.fontSizes.sm }}
              fullWidth={false}>
              Info Toast
            </Button>
          </View>
        </Card>

        <Card variant="outlined">
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.lg,
              fontWeight: theme.typography.fontWeights.bold,
              marginBottom: theme.spacing.md,
            }}>
            Progress Bars
          </Text>

          {/* Different variants */}
          <View style={{ gap: theme.spacing.md }}>
            <Progress value={75} variant="primary" showLabel />
            <Progress value={60} variant="success" showLabel />
            <Progress value={45} variant="warning" showLabel />
            <Progress value={30} variant="error" showLabel />
            <Progress value={90} variant="info" showLabel />
          </View>

          {/* Different sizes */}
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.md,
              fontWeight: theme.typography.fontWeights.semibold,
              marginTop: theme.spacing.lg,
              marginBottom: theme.spacing.sm,
            }}>
            Different Sizes
          </Text>
          <View style={{ gap: theme.spacing.md }}>
            <Progress value={65} size="sm" variant="primary" label="Small" />
            <Progress value={65} size="md" variant="primary" label="Medium" />
            <Progress value={65} size="lg" variant="primary" label="Large" />
          </View>

          {/* Custom labels */}
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.md,
              fontWeight: theme.typography.fontWeights.semibold,
              marginTop: theme.spacing.lg,
              marginBottom: theme.spacing.sm,
            }}>
            Custom Labels
          </Text>
          <View style={{ gap: theme.spacing.md }}>
            <Progress value={85} variant="success" label="Uploading file..." showLabel />
            <Progress value={40} variant="info" label="Processing..." showLabel />
          </View>

          {/* Indeterminate (Loading) */}
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.typography.fontSizes.md,
              fontWeight: theme.typography.fontWeights.semibold,
              marginTop: theme.spacing.lg,
              marginBottom: theme.spacing.sm,
            }}>
            Loading Animation
          </Text>
          <Progress value={0} variant="primary" indeterminate label="Loading..." />
        </Card>

        <Button variant="primary" onPress={() => setBottomSheetVisible(true)}>
          Open Bottom Sheet
        </Button>
        <Button variant="secondary" onPress={() => setModalVisible(true)}>
          Open Modal
        </Button>
      </ScrollView>

      <Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        position="center"
        title="Custom Modal">
        <View style={{ padding: theme.spacing.lg }}>
          <Text
            style={{
              color: theme.colors.textSecondary,
              fontSize: theme.typography.fontSizes.md,
              marginBottom: theme.spacing.lg,
            }}>
            This is our custom modal component with theme support, smooth animations, and a built-in
            header with close button.
          </Text>
          <Input placeholder="Enter something" />
          <View style={{ height: theme.spacing.md }} />
          <Button onPress={() => setModalVisible(false)}>Close Modal</Button>
        </View>
      </Modal>

      <BottomSheet visible={bottomSheetVisible} onClose={() => setBottomSheetVisible(false)}>
        <View style={{ flex: 1 }}>
          <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
            <Text
              style={{
                color: theme.colors.text,
                fontSize: theme.typography.fontSizes.xl,
                fontWeight: theme.typography.fontWeights.bold,
                marginBottom: theme.spacing.md,
              }}>
              Bottom Sheet Title
            </Text>
            <Text
              style={{
                color: theme.colors.textSecondary,
                fontSize: theme.typography.fontSizes.md,
                marginBottom: theme.spacing.lg,
              }}>
              This is a bottom sheet component. You can swipe down to close or tap the backdrop.
            </Text>
            <Input placeholder="Enter your email" />
            <View style={{ height: theme.spacing.md }} />
            <Input placeholder="Enter your password" secureTextEntry />
          </ScrollView>

          <View
            style={{
              paddingTop: theme.spacing.md,
            }}>
            <Button
              variant="primary"
              onPress={() => {
                setBottomSheetVisible(false);
              }}>
              Close Bottom Sheet
            </Button>
            <View style={{ height: theme.spacing.sm }} />
            <Button variant="outline" onPress={() => setBottomSheetVisible(false)}>
              Cancel
            </Button>
          </View>
        </View>
      </BottomSheet>

      {/* Left Drawer */}
      <Drawer
        visible={leftDrawerVisible}
        onClose={() => setLeftDrawerVisible(false)}
        position="left"
        header={
          <View style={{ marginTop: theme.spacing.xxl }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.xl,
                fontWeight: theme.typography.fontWeights.bold,
                color: theme.colors.text,
              }}>
              UI Components
            </Text>
          </View>
        }
        footer={
          <Button variant="primary" onPress={() => setLeftDrawerVisible(false)}>
            BUY PRO
          </Button>
        }>
        <View style={{}}>
          <TouchableOpacity
            style={{
              paddingVertical: theme.spacing.md,
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.border,
            }}
            onPress={() => {
              toaster.info('Home clicked');
              setLeftDrawerVisible(false);
            }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.md,
                color: theme.colors.text,
              }}>
              Home
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              paddingVertical: theme.spacing.md,
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.border,
            }}
            onPress={() => {
              toaster.info('Profile clicked');
              setLeftDrawerVisible(false);
            }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.md,
                color: theme.colors.text,
              }}>
              Profile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              paddingVertical: theme.spacing.md,
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.border,
            }}
            onPress={() => {
              toaster.info('Settings clicked');
              setLeftDrawerVisible(false);
            }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.md,
                color: theme.colors.text,
              }}>
              Settings
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              paddingVertical: theme.spacing.md,
              borderBottomWidth: 1,
              borderBottomColor: theme.colors.border,
            }}
            onPress={() => {
              toaster.info('About clicked');
              setLeftDrawerVisible(false);
            }}>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.md,
                color: theme.colors.text,
              }}>
              About
            </Text>
          </TouchableOpacity>
        </View>
      </Drawer>

      {/* Right Drawer */}
      <Drawer
        visible={rightDrawerVisible}
        onClose={() => setRightDrawerVisible(false)}
        position="right"
        width={320}
        header={
          <View>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.xxl,
                fontWeight: theme.typography.fontWeights.bold,
                color: theme.colors.text,
              }}>
              Filters
            </Text>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.sm,
                color: theme.colors.textSecondary,
                marginTop: theme.spacing.xs,
              }}>
              Customize your preferences
            </Text>
          </View>
        }
        footer={
          <View style={{ gap: theme.spacing.sm }}>
            <Button
              variant="primary"
              onPress={() => {
                toaster.success('Filters applied!');
                setRightDrawerVisible(false);
              }}>
              Apply Filters
            </Button>
            <Button variant="outline" onPress={() => setRightDrawerVisible(false)}>
              Cancel
            </Button>
          </View>
        }>
        <View style={{ gap: theme.spacing.lg }}>
          <View>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.md,
                fontWeight: theme.typography.fontWeights.semibold,
                color: theme.colors.text,
                marginBottom: theme.spacing.sm,
              }}>
              Category
            </Text>
            <Select
              placeholder="Select category"
              value={selectedCountry}
              onValueChange={setSelectedCountry}
              options={[
                { label: 'All', value: 'all' },
                { label: 'Electronics', value: 'electronics' },
                { label: 'Fashion', value: 'fashion' },
                { label: 'Home', value: 'home' },
              ]}
            />
          </View>

          <View>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.md,
                fontWeight: theme.typography.fontWeights.semibold,
                color: theme.colors.text,
                marginBottom: theme.spacing.sm,
              }}>
              Price Range
            </Text>
            <View style={{ gap: theme.spacing.sm }}>
              <Input placeholder="Min price" keyboardType="numeric" />
              <Input placeholder="Max price" keyboardType="numeric" />
            </View>
          </View>

          <View>
            <Text
              style={{
                fontSize: theme.typography.fontSizes.md,
                fontWeight: theme.typography.fontWeights.semibold,
                color: theme.colors.text,
                marginBottom: theme.spacing.sm,
              }}>
              Options
            </Text>
            <View style={{ gap: theme.spacing.md }}>
              <Checkbox
                value={termsAccepted}
                onValueChange={setTermsAccepted}
                label="In stock only"
              />
              <Checkbox
                value={newsletterSubscribed}
                onValueChange={setNewsletterSubscribed}
                label="Free shipping"
              />
              <Checkbox value={rememberMe} onValueChange={setRememberMe} label="On sale" />
            </View>
          </View>
        </View>
      </Drawer>

      {/* Bottom Navigation Bar */}
      <BottomNavBar
        activeKey={activeTab}
        onItemPress={(key) => {
          setActiveTab(key);
          toaster.info(`Navigated to ${key}`);
        }}
        items={[
          { key: 'home', label: 'Home', icon: 'home' },
          { key: 'search', label: 'Search', icon: 'search', badge: 3 },
          { key: 'notifications', label: 'Notifications', icon: 'notifications', badge: 12 },
          { key: 'profile', label: 'Profile', icon: 'person' },
        ]}
      />
    </View>
  );
};

export default UIList;
