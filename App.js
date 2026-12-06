
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Image,
  TextInput,
  Pressable,
  Alert,
} from 'react-native';

const COLORS = {
  cream: '#FFF8EF',
  green: '#536F55',
  maroon: '#873E53',
  pink: '#F4E0E0',
  sage: '#E9ECDF',
  text: '#554E49',
  white: '#FFFFFF',
};
export default function App() {
  const [screen, setScreen] = useState('home');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Habit states
  const [habits, setHabits] = useState([]);
  const [editingHabit, setEditingHabit] = useState(null);

  // Navigation
  const openLogin = () => setScreen('login');
  const openHome = () => setScreen('home');
  const openRegister = () => setScreen('register');
  const openDashboard = () => setScreen('dashboard');

  // Open Add Habit screen
  const openAddHabit = () => {
    setEditingHabit(null);
    setScreen('addHabit');
  };

  // Save new habit or update existing habit
  const saveHabit = (habitData) => {
    if (editingHabit) {
      setHabits(previous =>
        previous.map(habit =>
          habit.id === editingHabit.id
            ? { ...habitData, id: editingHabit.id, completed: editingHabit.completed }
            : habit
        )
      );
    } else {
      setHabits(previous => [
        ...previous,
        {
          ...habitData,
          id: Date.now(),
          completed: false,
        },
      ]);
    }

    setEditingHabit(null);
    setScreen('dashboard');
  };

  // Edit habit
  const editHabit = (habit) => {
    setEditingHabit(habit);
    setScreen('addHabit');
  };

  // Delete habit
  const deleteHabit = (id) => {
    Alert.alert(
      'Delete Habit',
      'Are you sure you want to delete this habit?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setHabits(previous =>
              previous.filter(habit => habit.id !== id)
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor={COLORS.cream}
        barStyle="dark-content"
      />

      {screen === 'home' ? (
        <HomeScreen
          onLogin={openLogin}
          onGetStarted={openRegister}
        />
      ) : screen === 'login' ? (
        <LoginScreen
          onBack={openHome}
          onSuccess={openDashboard}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
        />
      ) : screen === 'register' ? (
        <RegisterScreen
          onBack={openHome}
          onLogin={openLogin}
          onSuccess={openDashboard}
          fullName={fullName}
          setFullName={setFullName}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
        />
      ) : screen === 'addHabit' ? (
        <AddHabitScreen
          onBack={() => setScreen('dashboard')}
          onSave={saveHabit}
          editingHabit={editingHabit}
        />
      ) : (
        <DashboardScreen
          name={fullName || 'Bloom'}
          email={email}
          habits={habits}
          onLogout={openHome}
          onAddHabit={openAddHabit}
          onEditHabit={editHabit}
          onDeleteHabit={deleteHabit}
        />
      )}
    </SafeAreaView>
  );
}

// HOME SCREEN
function HomeScreen({ onLogin, onGetStarted }) {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Navigation */}
      <View style={styles.navbar}>
        <Pressable onPress={() => {}}>
          <Text style={styles.logo}>HabitBloom</Text>
        </Pressable>

        <View style={styles.navLinks}>
          <Pressable>
            <Text style={styles.navText}>Home</Text>
          </Pressable>

          <Pressable onPress={onLogin}>
            <Text style={styles.navText}>Login</Text>
          </Pressable>

          <Pressable onPress={onGetStarted}>
            <Text style={styles.navText}>Get Started</Text>
          </Pressable>
        </View>
      </View>

      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.heroContent}>
          <Text style={styles.eyebrow}>
            ✿ A FRESH START EVERY DAY
          </Text>

          <Text style={styles.heroTitle}>
            Grow Better{'\n'}
            Habits,{'\n'}
            <Text style={styles.italicTitle}>
              One Day at a{'\n'}Time.
            </Text>
          </Text>

          <Text style={styles.heroDescription}>
            You don't have to change everything in one day.
            Start with one small habit, stay consistent,
            and let the little things make a difference.
          </Text>

          <View style={styles.heroButtons}>
            <Pressable
              style={styles.primaryButton}
              onPress={onGetStarted}
            >
              <Text style={styles.primaryButtonText}>
                Get Started →
              </Text>
            </Pressable>

            <Pressable
              style={styles.secondaryButton}
              onPress={onLogin}
            >
              <Text style={styles.secondaryButtonText}>
                Login
              </Text>
            </Pressable>
          </View>
        </View>

        <Image
          source={require('./assets/habitbloom-hero.png')}
          style={styles.heroImage}
          resizeMode="cover"
        />
      </View>

      {/* Inspirational Quote */}
      <View style={styles.quoteSection}>
        <Text style={styles.smallQuote}>
          Little by little ♡
        </Text>

        <View style={styles.quoteBox}>
          <Text style={styles.quoteText}>
            ❝ Small, consistent actions create the biggest
            changes. ✿
          </Text>
        </View>
      </View>

      {/* Features */}
      <View style={styles.featuresSection}>
        <Text style={styles.featureEyebrow}>
          ✿ WHAT YOU CAN DO ✿
        </Text>

        <Text style={styles.featuresHeading}>
          Make Every Day{' '}
          <Text style={styles.maroonText}>Count</Text>
        </Text>

        <Text style={styles.featuresSubtitle}>
          Everything you need to build a better daily routine.
        </Text>

        <View style={styles.featureCards}>
          <View style={[styles.featureCard, styles.sageCard]}>
            <Text style={styles.featureIcon}>✓</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Build Habits</Text>
              <Text style={styles.featureDescription}>
                Create meaningful daily habits and develop
                positive routines.
              </Text>
            </View>
            <Text style={styles.decorativeFlower}>✿</Text>
          </View>

          <View style={[styles.featureCard, styles.pinkCard]}>
            <Text style={styles.featureIcon}>↗</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Track Progress</Text>
              <Text style={styles.featureDescription}>
                Monitor your daily achievements and celebrate
                your progress.
              </Text>
            </View>
            <Text style={styles.decorativeFlower}>✿</Text>
          </View>

          <View style={[styles.featureCard, styles.lavenderCard]}>
            <Text style={styles.featureIcon}>♡</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Grow Together</Text>
              <Text style={styles.featureDescription}>
                Join challenges with friends and motivate
                each other.
              </Text>
            </View>
            <Text style={styles.decorativeFlower}>✿</Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerLogo}>✿ HabitBloom</Text>
        <Text style={styles.footerText}>
          Small steps. Beautiful growth. ♡
        </Text>
      </View>
    </ScrollView>
  );
}

// LOGIN SCREEN
function LoginScreen({
  onBack,
  onSuccess,
  email,
  setEmail,
  password,
  setPassword,
}) {
  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        'Missing Details',
        'Please enter your email and password.'
      );
      return;
    }

    onSuccess();
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Forgot Password',
      'Password recovery will be added later.'
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.loginPage}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {/* Logo */}
      <Pressable onPress={onBack}>
        <Text style={styles.logo}>HabitBloom</Text>
      </Pressable>

      {/* Flower Decoration */}
      <Text style={styles.loginFlower}>🌷</Text>

      {/* Heading */}
      <Text style={styles.loginHeading}>
        Welcome Back!
      </Text>

      <Text style={styles.loginSubtitle}>
        Your journey of growth continues here.
      </Text>

      {/* Login Form */}
      <View style={styles.loginCard}>
        <Text style={styles.inputLabel}>
          Email Address
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#A49A91"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={styles.inputLabel}>
          Password
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#A49A91"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Forgot Password */}
        <Pressable
          style={styles.forgotButton}
          onPress={handleForgotPassword}
        >
          <Text style={styles.forgotText}>
            Forgot Password?
          </Text>
        </Pressable>

        {/* Login Button */}
        <Pressable
          style={styles.primaryLoginButton}
          onPress={handleLogin}
        >
          <Text style={styles.primaryButtonText}>
            Login
          </Text>
        </Pressable>
      </View>

      {/* Quote */}
      <Text style={styles.loginQuote}>
        "Trust the timing of your bloom."
      </Text>

      {/* Back to Home */}
      <Pressable onPress={onBack}>
        <Text style={styles.backHome}>
          ← Back to Home
        </Text>
      </Pressable>
    </ScrollView>
  );
}// REGISTER SCREEN

function RegisterScreen({
  onBack,
  onLogin,
  onSuccess,
  fullName,
  setFullName,
  email,
  setEmail,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordChecks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  const strength = passwordChecks.filter(Boolean).length;

  const strengthLabels = ['Not entered', 'Weak', 'Fair', 'Good', 'Strong'];

  const strengthColors = [
    '#D8D0C8',
    '#C66B70',
    '#D69B58',
    '#8DA477',
    COLORS.green,
  ];

  const handleRegister = () => {
    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert('Missing Details', 'Please complete all fields.');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Weak Password', 'Password must contain at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Your passwords do not match.');
      return;
    }

    Alert.alert(
      'HabitBloom',
      'Registration UI is ready. Account creation will be connected later.'
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.registerPage}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >

      {/* Header */}
      <View style={styles.registerTopBar}>
        <Pressable onPress={onBack} style={styles.registerBackButton}>
          <Text style={styles.registerBackText}>‹</Text>
        </Pressable>

        <Text style={styles.registerLogo}>HabitBloom</Text>

        <Text style={styles.registerFlower}>✿</Text>
      </View>

      {/* Decorative Hero */}
      <View style={styles.registerHero}>

        <Text style={styles.registerEyebrow}>
          A LITTLE STEP, A NEW BEGINNING
        </Text>

        <Text style={styles.registerHeading}>
          Let's make room{"\n"}
          to <Text style={styles.registerHeadingAccent}>bloom.</Text>
        </Text>

        <Text style={styles.registerSubtitle}>
          Create your space, nurture your routines,
          and celebrate every little win.
        </Text>

        <Text style={styles.registerDecoration}>🌷</Text>

        <Text style={styles.registerLeaf}>❧</Text>

      </View>

      {/* Registration Form */}
      <View style={styles.registerCard}>

        <View style={styles.registerCardHeadingRow}>
          <View>
            <Text style={styles.registerCardTitle}>
              Create Your Account
            </Text>

            <Text style={styles.registerCardSubtitle}>
              Your journey starts here.
            </Text>
          </View>

          <View style={styles.registerStepBadge}>
            <Text style={styles.registerStepNumber}>01</Text>
            <Text style={styles.registerStepLabel}>START</Text>
          </View>
        </View>

        <Text style={styles.registerInputLabel}>FULL NAME</Text>

        <View style={styles.registerInputWrap}>
          <Text style={styles.registerInputIcon}>♙</Text>

          <TextInput
            style={styles.registerInput}
            placeholder="Enter your full name"
            placeholderTextColor="#A49A91"
            value={fullName}
            onChangeText={setFullName}
            autoCapitalize="words"
          />
        </View>

        <Text style={styles.registerInputLabel}>EMAIL ADDRESS</Text>

        <View style={styles.registerInputWrap}>
          <Text style={styles.registerInputIcon}>✉</Text>

          <TextInput
            style={styles.registerInput}
            placeholder="Enter your email"
            placeholderTextColor="#A49A91"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <Text style={styles.registerInputLabel}>PASSWORD</Text>

        <View style={styles.registerInputWrap}>
          <Text style={styles.registerInputIcon}>♧</Text>

          <TextInput
            style={styles.registerInput}
            placeholder="Create a password"
            placeholderTextColor="#A49A91"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />

          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Text style={styles.registerShowText}>
              {showPassword ? 'HIDE' : 'SHOW'}
            </Text>
          </Pressable>
        </View>

        {/* Password Strength */}
        <View style={styles.passwordStrengthHeader}>
          <Text style={styles.passwordStrengthTitle}>
            Password strength
          </Text>

          <Text
            style={[
              styles.passwordStrengthValue,
              { color: strengthColors[strength] },
            ]}
          >
            {strengthLabels[strength]}
          </Text>
        </View>

        <View style={styles.passwordStrengthTrack}>
          {[1, 2, 3, 4].map((item) => (
            <View
              key={item}
              style={[
                styles.passwordStrengthSegment,
                {
                  backgroundColor:
                    strength >= item
                      ? strengthColors[strength]
                      : '#EDE7E0',
                },
              ]}
            />
          ))}
        </View>

        <Text style={styles.passwordHint}>
          Use 8+ characters, including a number and a symbol.
        </Text>

        <Text style={styles.registerInputLabel}>CONFIRM PASSWORD</Text>

        <View style={styles.registerInputWrap}>
          <Text style={styles.registerInputIcon}>♧</Text>

          <TextInput
            style={styles.registerInput}
            placeholder="Confirm your password"
            placeholderTextColor="#A49A91"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirmPassword}
            autoCapitalize="none"
          />

          <Pressable
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <Text style={styles.registerShowText}>
              {showConfirmPassword ? 'HIDE' : 'SHOW'}
            </Text>
          </Pressable>
        </View>

        {/* Create Account */}
        <Pressable
          style={styles.registerCreateButton}
          onPress={handleRegister}
        >
          <Text style={styles.registerCreateButtonText}>
            Create My Account →
          </Text>
        </Pressable>

        {/* Google Sign Up */}
        <View style={styles.registerDividerRow}>
          <View style={styles.registerDivider} />
          <Text style={styles.registerOrText}>OR JOIN WITH</Text>
          <View style={styles.registerDivider} />
        </View>

        <Pressable
          style={styles.googleButton}
          onPress={() =>
            Alert.alert('Google Sign Up', 'Google sign-up will be added later.')
          }
        >
          <Text style={styles.googleG}>G</Text>
          <Text style={styles.googleButtonText}>
            Continue with Google
          </Text>
        </Pressable>

        <Text style={styles.registerTerms}>
          By creating an account, you agree to our Terms and Privacy Policy.
        </Text>

      </View>

      {/* Existing Account */}
      <View style={styles.registerLoginRow}>
        <Text style={styles.registerLoginText}>
          Already have an account? 
        </Text>

        <Pressable onPress={onLogin}>
          <Text style={styles.registerLoginLink}> Login</Text>
        </Pressable>
      </View>

      <Text style={styles.registerQuote}>
        "Every flower blooms in its own time."
      </Text>

    </ScrollView>
  );
}
//dashboard

function DashboardScreen({
  name,
  email,
  habits,
  onLogout,
  onAddHabit,
  onEditHabit,
  onDeleteHabit,
}) {
  const completed = habits.filter(habit => habit.completed).length;

  const progress = habits.length > 0
    ? Math.round((completed / habits.length) * 100)
    : 0;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.dashboardPage}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.dashboardHeader}>
        <Text style={styles.dashboardLogo}>✿ HabitBloom</Text>
        <Text style={styles.dashboardProfile}>🌸</Text>
      </View>

      <Text style={styles.dashboardEyebrow}>
        YOUR PERSONAL SPACE
      </Text>

      <Text style={styles.dashboardTitle}>Dashboard</Text>

      <View style={styles.dashboardWelcome}>
        <Text style={styles.dashboardEyebrow}>
          A FRESH START, A NEW DAY
        </Text>

        <Text style={styles.dashboardGreeting}>
          Good Day, {name.split(' ')[0]}! 🌷
        </Text>

        <Text style={styles.dashboardSubtitle}>
          Small steps today, beautiful changes tomorrow.
        </Text>

        <Text style={styles.dashboardEmail}>{email}</Text>
      </View>

      <View style={styles.dashboardQuote}>
        <Text style={styles.dashboardQuoteText}>
          ❝ Trust the timing of your bloom. Keep growing,
          one habit at a time. ✿
        </Text>
      </View>

      {/* Today's Goals */}
      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardCardTitle}>
          Today's Goals
        </Text>

        <Text style={styles.dashboardCardSubtitle}>
          Make today count
        </Text>

        {habits.length === 0 ? (
          <Text style={styles.dashboardCardSubtitle}>
            No habits yet. Start by adding your first habit! 🌱
          </Text>
        ) : (
          habits.map(habit => (
            <View key={habit.id} style={styles.habitRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.dashboardGoal}>
                  {habit.completed ? '☑' : '□'}  {habit.name}
                </Text>

                <Text style={styles.dashboardCardSubtitle}>
                  {habit.category}
                </Text>
              </View>

              <Pressable onPress={() => onEditHabit(habit)}>
                <Text>✏️</Text>
              </Pressable>

              <Pressable onPress={() => onDeleteHabit(habit.id)}>
                <Text>🗑️</Text>
              </Pressable>
            </View>
          ))
        )}

        <Pressable
          style={styles.primaryLoginButton}
          onPress={onAddHabit}
        >
          <Text style={styles.primaryButtonText}>
            + Add New Habit
          </Text>
        </Pressable>
      </View>

      {/* Daily Balance */}
      <Text style={styles.dashboardSectionTitle}>
        Your Daily Space
      </Text>

      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardCardTitle}>
          Daily Balance
        </Text>

        <Text style={styles.dashboardCardSubtitle}>
          Your overall wellness
        </Text>

        <Text style={styles.dashboardProgress}>
          {progress}%
        </Text>

        <Text style={styles.dashboardStatHint}>
          COMPLETED
        </Text>
      </View>

      {/* Wellness Corner */}
      <Text style={styles.dashboardSectionTitle}>
        Your Wellness Corner
      </Text>

      {[
        ['👟', 'Keep Moving', 'Every little step matters.'],
        ['💧', 'Stay Hydrated', 'Remember to drink water.'],
        ['🧘', 'Find your calm', 'Take time to breathe.'],
        ['🌙', 'Rest Well', 'Give your body time to recover.'],
      ].map(([icon, title, description]) => (
        <View
          style={styles.dashboardWellnessCard}
          key={title}
        >
          <Text style={styles.dashboardStatIcon}>{icon}</Text>

          <View style={{ flex: 1 }}>
            <Text style={styles.dashboardCardTitle}>
              {title}
            </Text>

            <Text style={styles.dashboardCardSubtitle}>
              {description}
            </Text>
          </View>
        </View>
      ))}

      <Pressable
        style={styles.dashboardLogout}
        onPress={onLogout}
      >
        <Text style={styles.dashboardLogoutText}>
          ↪ Logout
        </Text>
      </Pressable>
    </ScrollView>
  );
}

function AddHabitScreen({ onBack, onSave, editingHabit }) {
  const [habitName, setHabitName] = useState(
    editingHabit?.name || ''
  );

  const [category, setCategory] = useState(
    editingHabit?.category || ''
  );

  const handleSave = () => {
    if (!habitName.trim() || !category.trim()) {
      Alert.alert(
        'Missing Details',
        'Please enter a habit name and category.'
      );
      return;
    }

    onSave({
      name: habitName.trim(),
      category: category.trim(),
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.dashboardPage}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={onBack}>
        <Text style={styles.backHome}>
          ← Back to Dashboard
        </Text>
      </Pressable>

      <Text style={styles.dashboardTitle}>
        {editingHabit ? 'Edit Your Habit' : 'Create a New Habit'} 🌷
      </Text>

      <Text style={styles.dashboardSubtitle}>
        Small steps create beautiful changes.
      </Text>

      <View style={styles.dashboardCard}>
        <Text style={styles.inputLabel}>Habit Name</Text>

        <TextInput
          style={styles.input}
          placeholder="e.g. Morning Walk"
          placeholderTextColor="#A49A91"
          value={habitName}
          onChangeText={setHabitName}
        />

        <Text style={styles.inputLabel}>Category</Text>

        <TextInput
          style={styles.input}
          placeholder="e.g. Fitness, Study, Wellness"
          placeholderTextColor="#A49A91"
          value={category}
          onChangeText={setCategory}
        />

        <Pressable
          style={styles.primaryLoginButton}
          onPress={handleSave}
        >
          <Text style={styles.primaryButtonText}>
            {editingHabit ? 'Update Habit' : 'Save Habit'}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}


// STYLES
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },

  navbar: {
    paddingHorizontal: 20,
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E7DE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  logo: {
    fontSize: 22,
    color: '#272421',
    fontWeight: '600',
    fontFamily: 'serif',
  },

  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  navText: {
    fontSize: 12,
    color: '#302D2A',
  },

  heroSection: {
    paddingTop: 48,
  },

  heroContent: {
    paddingHorizontal: 25,
  },

  eyebrow: {
    fontSize: 11,
    letterSpacing: 2,
    color: COLORS.green,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  heroTitle: {
    fontSize: 43,
    lineHeight: 49,
    color: COLORS.green,
    fontFamily: 'serif',
    fontWeight: 'bold',
  },

  italicTitle: {
    color: COLORS.maroon,
    fontStyle: 'italic',
  },

  heroDescription: {
    fontSize: 14,
    lineHeight: 25,
    color: '#69615C',
    marginTop: 20,
  },

  heroButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 23,
    marginBottom: 30,
  },

  primaryButton: {
    backgroundColor: COLORS.maroon,
    paddingHorizontal: 21,
    paddingVertical: 14,
    borderRadius: 30,
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },

  secondaryButton: {
    borderWidth: 1,
    borderColor: '#8FA18B',
    paddingHorizontal: 25,
    paddingVertical: 13,
    borderRadius: 30,
  },

  secondaryButtonText: {
    color: COLORS.green,
    fontSize: 14,
  },

  heroImage: {
    width: '100%',
    height: 235,
    borderTopLeftRadius: 115,
    borderBottomLeftRadius: 115,
  },

  quoteSection: {
    paddingHorizontal: 20,
    paddingTop: 35,
  },

  smallQuote: {
    fontSize: 11,
    color: COLORS.maroon,
    fontFamily: 'serif',
    fontStyle: 'italic',
    marginBottom: 20,
  },

  quoteBox: {
    backgroundColor: COLORS.pink,
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 24,
    alignItems: 'center',
  },

  quoteText: {
    fontSize: 14,
    fontFamily: 'serif',
    fontStyle: 'italic',
    color: COLORS.maroon,
    textAlign: 'center',
    lineHeight: 24,
  },

  featuresSection: {
    paddingHorizontal: 20,
    paddingTop: 38,
    paddingBottom: 20,
    alignItems: 'center',
  },

  featureEyebrow: {
    fontSize: 9,
    letterSpacing: 2,
    color: COLORS.green,
    fontWeight: 'bold',
  },

  featuresHeading: {
    fontSize: 28,
    color: COLORS.green,
    fontFamily: 'serif',
    fontWeight: 'bold',
    marginTop: 10,
  },

  maroonText: {
    color: COLORS.maroon,
  },

  featuresSubtitle: {
    fontSize: 12,
    color: '#756C65',
    textAlign: 'center',
    marginTop: 7,
    marginBottom: 22,
  },

  featureCards: {
    width: '100%',
    gap: 12,
  },

  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 17,
    borderRadius: 13,
    minHeight: 105,
    overflow: 'hidden',
  },

  sageCard: {
    backgroundColor: '#E8ECDF',
  },

  pinkCard: {
    backgroundColor: '#F4E2E0',
  },

  lavenderCard: {
    backgroundColor: '#F0EAF2',
  },

  featureIcon: {
    width: 38,
    height: 38,
    borderRadius: 25,
    backgroundColor: '#FFFFFFB5',
    textAlign: 'center',
    textAlignVertical: 'center',
    overflow: 'hidden',
    fontSize: 19,
    color: COLORS.green,
    marginRight: 12,
  },

  featureContent: {
    flex: 1,
  },

  featureTitle: {
    fontSize: 15,
    color: COLORS.green,
    fontFamily: 'serif',
    fontWeight: 'bold',
    marginBottom: 6,
  },

  featureDescription: {
    fontSize: 11,
    color: '#706A64',
    lineHeight: 17,
  },

  decorativeFlower: {
    fontSize: 24,
    color: '#C9C5B4',
    marginLeft: 5,
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 28,
    borderTopWidth: 1,
    borderTopColor: '#EFE5DC',
  },

  footerLogo: {
    fontSize: 21,
    color: COLORS.green,
    fontFamily: 'serif',
    fontWeight: 'bold',
  },

  footerText: {
    color: COLORS.maroon,
    fontSize: 12,
    marginTop: 8,
  },
  

// Login styles
loginPage: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 35,
    paddingBottom: 35,
    justifyContent: 'center',
  },

  loginFlower: {
    fontSize: 65,
    textAlign: 'center',
    marginTop: 35,
  },

  loginHeading: {
    fontSize: 36,
    fontFamily: 'serif',
    fontWeight: 'bold',
    color: COLORS.green,
    textAlign: 'center',
    marginTop: 15,
  },

  loginSubtitle: {
    fontSize: 14,
    color: COLORS.text,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },

  loginCard: {
    backgroundColor: COLORS.white,
    padding: 22,
    borderRadius: 20,
    elevation: 2,
  },

  inputLabel: {
    color: COLORS.green,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 9,
    marginTop: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: '#E8DED3',
    borderRadius: 10,
    padding: 14,
    fontSize: 14,
    color: COLORS.text,
    backgroundColor: COLORS.cream,
  },

  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: 15,
  },

  forgotText: {
    color: COLORS.maroon,
    fontSize: 12,
  },

  primaryLoginButton: {
    backgroundColor: COLORS.maroon,
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 25,
  },

  loginQuote: {
    color: COLORS.maroon,
    fontFamily: 'serif',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 28,
    fontSize: 15,
  },

  backHome: {
    textAlign: 'center',
    color: COLORS.green,
    marginTop: 25,
    fontSize: 14,
  },
 // REGISTER SCREEN STYLES
  registerPage: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 30,
  },

  registerTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  registerBackButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F0E8DE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  registerBackText: {
    color: COLORS.maroon,
    fontSize: 30,
    lineHeight: 32,
    marginTop: -4,
  },

  registerLogo: {
    color: '#272421',
    fontSize: 21,
    fontFamily: 'serif',
    fontWeight: '600',
  },

  registerTopSpacer: {
    width: 38,
  },

  registerHero: {
    backgroundColor: '#E9ECDF',
    borderRadius: 24,
    padding: 20,
    minHeight: 205,
    overflow: 'hidden',
    marginBottom: 18,
  },

  registerDecorTop: {
    position: 'absolute',
    right: 15,
    top: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },

  registerDecorLeaf: {
    fontSize: 58,
    color: '#A7B49B',
    transform: [{ rotate: '-28deg' }],
  },

  registerDecorFlower: {
    fontSize: 35,
    color: '#C77F91',
    marginTop: 24,
    marginLeft: -12,
  },

  registerHeroText: {
    width: '78%',
    zIndex: 1,
  },

  registerEyebrow: {
    color: COLORS.maroon,
    fontSize: 9,
    letterSpacing: 1.5,
    fontWeight: '700',
    marginBottom: 10,
  },

  registerHeading: {
    color: COLORS.green,
    fontFamily: 'serif',
    fontWeight: 'bold',
    fontSize: 31,
    lineHeight: 36,
  },

  registerHeadingAccent: {
    color: COLORS.maroon,
    fontStyle: 'italic',
  },

  registerSubtitle: {
    color: '#69615C',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 9,
    maxWidth: 235,
  },

  registerBotanical: {
    position: 'absolute',
    right: 16,
    bottom: 12,
    alignItems: 'center',
  },

  registerBotanicalCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#F8E8E6',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },

  registerBotanicalEmoji: {
    fontSize: 37,
  },

  registerBotanicalCaption: {
    color: COLORS.green,
    fontSize: 6,
    letterSpacing: 0.7,
    marginTop: 5,
    fontWeight: '700',
  },

  registerCard: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 19,
    elevation: 3,
    shadowColor: '#6B5148',
    shadowOpacity: 0.09,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },

  registerCardHeadingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  registerCardTitle: {
    color: COLORS.green,
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: 'bold',
  },

  registerCardSubtitle: {
    color: '#8A8179',
    fontSize: 10,
    marginTop: 4,
  },

  registerStepBadge: {
    backgroundColor: '#F7E8E7',
    borderRadius: 12,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  registerStepNumber: {
    color: COLORS.maroon,
    fontFamily: 'serif',
    fontWeight: 'bold',
    fontSize: 17,
  },

  registerStepLabel: {
    color: COLORS.maroon,
    fontSize: 6,
    letterSpacing: 1,
    fontWeight: '700',
  },

  registerInputLabel: {
    color: COLORS.green,
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: '700',
    marginTop: 15,
    marginBottom: 7,
  },

  registerInputWrap: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#E8DED3',
    borderRadius: 12,
    backgroundColor: COLORS.cream,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  registerInputIcon: {
    color: '#A17A7D',
    fontSize: 17,
    width: 25,
  },

  registerInput: {
    flex: 1,
    paddingVertical: 12,
    color: COLORS.text,
    fontSize: 12,
  },

  registerShowText: {
    color: COLORS.maroon,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
    paddingLeft: 6,
  },

  passwordStrengthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 9,
    marginBottom: 6,
  },

  passwordStrengthTitle: {
    color: '#827970',
    fontSize: 9,
  },

  passwordStrengthValue: {
    fontSize: 9,
    fontWeight: '700',
  },

  passwordStrengthTrack: {
    flexDirection: 'row',
    gap: 5,
  },

  passwordStrengthSegment: {
    flex: 1,
    height: 4,
    borderRadius: 4,
  },

  passwordHint: {
    color: '#9A9188',
    fontSize: 8,
    marginTop: 6,
  },

  registerCreateButton: {
    backgroundColor: COLORS.maroon,
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 22,
    elevation: 2,
  },

  registerCreateButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },

  registerDividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 19,
    marginBottom: 13,
  },

  registerDivider: {
    flex: 1,
    height: 1,
    backgroundColor: '#EEE6DE',
  },

  registerOrText: {
    color: '#9B9188',
    fontSize: 8,
    letterSpacing: 1.2,
    marginHorizontal: 10,
    fontWeight: '700',
  },

  googleButton: {
    borderWidth: 1,
    borderColor: '#E8DED3',
    borderRadius: 30,
    minHeight: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  googleG: {
    color: '#4285F4',
    fontSize: 17,
    fontWeight: 'bold',
    marginRight: 10,
  },

  googleButtonText: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '600',
  },

  registerTerms: {
    color: '#9A9188',
    fontSize: 8,
    textAlign: 'center',
    lineHeight: 14,
    marginTop: 13,
  },

  registerTermsAccent: {
    color: COLORS.maroon,
    fontWeight: '700',
  },

  registerLoginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },

  registerLoginText: {
    color: COLORS.text,
    fontSize: 11,
  },

  registerLoginLink: {
    color: COLORS.maroon,
    fontSize: 11,
    fontWeight: '700',
  },

  registerQuote: {
    color: COLORS.maroon,
    fontFamily: 'serif',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 13,
  },

  dashboardPage: {
    padding: 20,
    paddingBottom: 40,
  },
  dashboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  dashboardLogo: {
    fontSize: 23,
    color: COLORS.green,
    fontFamily: 'serif',
    fontWeight: 'bold',
  },
  dashboardProfile: {
    fontSize: 30,
    backgroundColor: COLORS.pink,
    borderRadius: 30,
    padding: 8,
  },
  dashboardEyebrow: {
    color: COLORS.maroon,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  dashboardTitle: {
    fontSize: 34,
    color: COLORS.green,
    fontFamily: 'serif',
    marginBottom: 22,
  },
  dashboardWelcome: {
    backgroundColor: COLORS.sage,
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,
  },
  dashboardGreeting: {
    fontSize: 27,
    color: COLORS.green,
    fontFamily: 'serif',
    fontWeight: 'bold',
    marginVertical: 8,
  },
  dashboardSubtitle: {
    color: COLORS.text,
    fontSize: 13,
  },
  dashboardEmail: {
    color: COLORS.maroon,
    fontSize: 11,
    marginTop: 10,
  },
  dashboardQuote: {
    backgroundColor: COLORS.maroon,
    padding: 22,
    borderRadius: 16,
    marginBottom: 20,
  },
  dashboardQuoteText: {
    color: COLORS.white,
    fontSize: 15,
    fontFamily: 'serif',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
  },
  dashboardStats: {
    gap: 12,
    marginBottom: 25,
  },
  dashboardStatCard: {
    backgroundColor: COLORS.white,
    padding: 17,
    borderRadius: 17,
    elevation: 2,
  },
  dashboardStatIcon: {
    fontSize: 25,
    marginBottom: 8,
  },
  dashboardStatLabel: {
    color: COLORS.text,
    fontSize: 10,
    letterSpacing: 1,
  },
  dashboardStatNumber: {
    color: COLORS.green,
    fontFamily: 'serif',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 5,
  },
  dashboardStatHint: {
    color: COLORS.text,
    fontSize: 11,
    marginTop: 3,
  },
  dashboardSectionTitle: {
    color: COLORS.green,
    fontFamily: 'serif',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 14,
    marginTop: 8,
  },
  dashboardCard: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 2,
  },
  dashboardCardTitle: {
    color: COLORS.green,
    fontFamily: 'serif',
    fontSize: 21,
    fontWeight: 'bold',
  },
  dashboardCardSubtitle: {
    color: COLORS.text,
    fontSize: 12,
    marginTop: 6,
  },
  dashboardProgress: {
    color: COLORS.maroon,
    fontSize: 38,
    fontFamily: 'serif',
    textAlign: 'center',
    marginTop: 18,
  },
  dashboardGoal: {
    color: COLORS.text,
    fontSize: 14,
    marginTop: 17,
  },
  dashboardWellnessCard: {
    backgroundColor: COLORS.white,
    padding: 17,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  dashboardLogout: {
    backgroundColor: COLORS.pink,
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  dashboardLogoutText: {
    color: COLORS.maroon,
    fontSize: 15,
    fontWeight: 'bold',
  },
  

  
});

