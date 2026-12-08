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

  const [habits, setHabits] = useState([]);
  const [editingHabit, setEditingHabit] = useState(null);

  // Navigation
  const openLogin = () => setScreen('login');
  const openHome = () => setScreen('home');
  const openRegister = () => setScreen('register');
  const openDashboard = () => setScreen('dashboard');
  const openMyHabits = () => setScreen('habits');
  const openProgress = () => setScreen('progress');
  const openCalendar = () => setScreen('calendar');
  const openWellness = () => setScreen('wellness');
  const openAdmin = () => setScreen('admin');

  const openAddHabit = () => {
    setEditingHabit(null);
    setScreen('addHabit');
  };

  // Toggle habit completion
  const toggleHabit = (id) => {
    setHabits(previous =>
      previous.map(habit =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  };

  // Save or update habit
  const saveHabit = (habitData) => {
    if (editingHabit) {
      setHabits(previous =>
        previous.map(habit =>
          habit.id === editingHabit.id
            ? {
                ...habitData,
                id: editingHabit.id,
                completed: editingHabit.completed,
              }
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
           onAdmin={openAdmin}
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
          onBack={openDashboard}
          onSave={saveHabit}
          editingHabit={editingHabit}
        />
      ) : screen === 'habits' ? (
        <MyHabitsScreen
          habits={habits}
          onBack={openDashboard}
          onAddHabit={openAddHabit}
          onEditHabit={editHabit}
          onDeleteHabit={deleteHabit}
          onToggleHabit={toggleHabit}
        />
      ) : screen === 'progress' ? (
        <ProgressScreen habits={habits} onBack={openDashboard} />
      ) : screen === 'calendar' ? (
        <CalendarScreen habits={habits} onBack={openDashboard} />
      ) : screen === 'wellness' ? (
        <WellnessScreen onBack={openDashboard} />
      ): screen === 'admin' ? (
        <AdminDashboardScreen onBack={openHome} />
      ) : (
        <DashboardScreen
          name={fullName || 'Bloom'}
          email={email}
          habits={habits}
          onLogout={openHome}
          onAddHabit={openAddHabit}
          onEditHabit={editHabit}
          onDeleteHabit={deleteHabit}
          onViewHabits={openMyHabits}
          onViewProgress={openProgress}
          onViewCalendar={openCalendar}
          onViewWellness={openWellness}
        />
      )}
    </SafeAreaView>
  );
}

// HOME SCREEN
function HomeScreen({ onLogin, onGetStarted, onAdmin }) {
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
          <Pressable onPress={onAdmin}>
            <Text style={styles.navText}>Admin</Text>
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
                Get Started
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

      {/* Quote */}
      <View style={styles.quoteSection}>
        <Text style={styles.quoteText}>
          "Small steps every day lead to big changes."
        </Text>
        <Text style={styles.quoteAuthor}>— HabitBloom</Text>
      </View>

      {/* Features */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>
          A Little Growth Every Day
        </Text>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>🌱</Text>
          <Text style={styles.featureTitle}>Build Habits</Text>
          <Text style={styles.featureDescription}>
            Create meaningful routines and take small steps
            towards becoming your best self.
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>🌷</Text>
          <Text style={styles.featureTitle}>Track Progress</Text>
          <Text style={styles.featureDescription}>
            Celebrate your consistency and see how far
            you have grown.
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>🦋</Text>
          <Text style={styles.featureTitle}>Grow Together</Text>
          <Text style={styles.featureDescription}>
            Make space for balance, wellness and a better
            everyday routine.
          </Text>
        </View>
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
      Alert.alert('Missing Information', 'Please enter your email and password.');
      return;
    }

    // UI prototype: no backend authentication yet.
    onSuccess();
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.authContainer}
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>← Back to Home</Text>
      </Pressable>

      <View style={styles.authCard}>
        <Text style={styles.authLogo}>HabitBloom 🌷</Text>

        <Text style={styles.authTitle}>Welcome Back!</Text>

        <Text style={styles.authSubtitle}>
          Your journey of growth continues here.
        </Text>

        <Text style={styles.inputLabel}>Email Address</Text>
        <TextInput
          style={styles.authInput}
          placeholder="Enter your email"
          placeholderTextColor="#A49A93"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.inputLabel}>Password</Text>
        <TextInput
          style={styles.authInput}
          placeholder="Enter your password"
          placeholderTextColor="#A49A93"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable
          style={styles.authPrimaryButton}
          onPress={handleLogin}
        >
          <Text style={styles.authPrimaryButtonText}>
            Login
          </Text>
        </Pressable>

        <Text style={styles.authFooter}>
          Small steps lead to beautiful changes. ✿
        </Text>
      </View>
    </ScrollView>
  );
}


// REGISTER SCREEN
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
  const handleRegister = () => {
    if (
      !fullName.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      Alert.alert(
        'Missing Information',
        'Please fill in all the fields.'
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Weak Password',
        'Password must contain at least 6 characters.'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        'Password Mismatch',
        'Your passwords do not match.'
      );
      return;
    }

    // UI prototype: no backend account creation yet.
    onSuccess();
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.authContainer}
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>← Back to Home</Text>
      </Pressable>

      <View style={styles.authCard}>
        <Text style={styles.authLogo}>HabitBloom 🌷</Text>

        <Text style={styles.authTitle}>Create Account</Text>

        <Text style={styles.authSubtitle}>
          Begin your journey towards a healthier, happier you.
        </Text>

        <Text style={styles.inputLabel}>Full Name</Text>
        <TextInput
          style={styles.authInput}
          placeholder="Enter your full name"
          placeholderTextColor="#A49A93"
          value={fullName}
          onChangeText={setFullName}
        />

        <Text style={styles.inputLabel}>Email Address</Text>
        <TextInput
          style={styles.authInput}
          placeholder="Enter your email"
          placeholderTextColor="#A49A93"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.inputLabel}>Password</Text>
        <TextInput
          style={styles.authInput}
          placeholder="Create a password"
          placeholderTextColor="#A49A93"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.inputLabel}>Confirm Password</Text>
        <TextInput
          style={styles.authInput}
          placeholder="Confirm your password"
          placeholderTextColor="#A49A93"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <Pressable
          style={styles.authPrimaryButton}
          onPress={handleRegister}
        >
          <Text style={styles.authPrimaryButtonText}>
            Create Account
          </Text>
        </Pressable>

        <Pressable onPress={onLogin}>
          <Text style={styles.authSwitchText}>
            Already have an account? Login
          </Text>
        </Pressable>

        <Text style={styles.authFooter}>
          Every little step is a new beginning. ✿
        </Text>
      </View>
    </ScrollView>
  );
}
// DASHBOARD SCREEN
function DashboardScreen({
  name,
  email,
  habits,
  onLogout,
  onAddHabit,
  onEditHabit,
  onDeleteHabit,
  onViewHabits,
  onViewProgress,
  onViewCalendar,
  onViewWellness,
}) {
  const completed = habits.filter(
    habit => habit.completed
  ).length;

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

        <Pressable
          style={styles.secondaryButton}
          onPress={onViewHabits}
        >
          <Text style={styles.secondaryButtonText}>
            View All My Habits →
          </Text>
        </Pressable>

        {habits.length === 0 ? (
          <Text style={styles.dashboardCardSubtitle}>
            No habits yet. Start by adding your first habit! 🌱
          </Text>
        ) : (
          habits.map(habit => (
            <View key={habit.id} style={styles.habitRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.dashboardGoal}>
                  {habit.completed ? '☑' : '□'} {habit.name}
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

      {/* Navigation to other screens */}
      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardCardTitle}>
          Explore Your Growth
        </Text>

        <Text style={styles.dashboardCardSubtitle}>
          Your habits, routines and wellbeing in one place.
        </Text>

        <Pressable
          style={styles.featureNavButton}
          onPress={onViewProgress}
        >
          <Text style={styles.featureNavIcon}>📈</Text>
          <Text style={styles.featureNavText}>View Progress</Text>
          <Text style={styles.featureNavArrow}>→</Text>
        </Pressable>

        <Pressable
          style={styles.featureNavButton}
          onPress={onViewCalendar}
        >
          <Text style={styles.featureNavIcon}>🗓️</Text>
          <Text style={styles.featureNavText}>Habit Calendar</Text>
          <Text style={styles.featureNavArrow}>→</Text>
        </Pressable>

        <Pressable
          style={styles.featureNavButton}
          onPress={onViewWellness}
        >
          <Text style={styles.featureNavIcon}>🌿</Text>
          <Text style={styles.featureNavText}>Wellness Corner</Text>
          <Text style={styles.featureNavArrow}>→</Text>
        </Pressable>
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
// ADD / EDIT HABIT SCREEN
function AddHabitScreen({
  onBack,
  onSave,
  editingHabit,
}) {
  const [habitName, setHabitName] = useState(
    editingHabit ? editingHabit.name : ''
  );

  const [category, setCategory] = useState(
    editingHabit ? editingHabit.category : 'Personal Growth'
  );

  const categories = [
    'Health',
    'Fitness',
    'Personal Growth',
    'Mindfulness',
    'Study',
    'Lifestyle',
  ];

  const handleSave = () => {
    if (!habitName.trim()) {
      Alert.alert(
        'Habit Name Required',
        'Please enter a name for your habit.'
      );
      return;
    }

    onSave({
      name: habitName.trim(),
      category,
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.authContainer}
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>
          ← Back to Dashboard
        </Text>
      </Pressable>

      <View style={styles.authCard}>
        <Text style={styles.authLogo}>HabitBloom 🌷</Text>

        <Text style={styles.authTitle}>
          {editingHabit ? 'Edit Your Habit' : 'Plant a New Habit'}
        </Text>

        <Text style={styles.authSubtitle}>
          Every beautiful routine begins with one small step.
        </Text>

        <Text style={styles.inputLabel}>Habit Name</Text>

        <TextInput
          style={styles.authInput}
          placeholder="e.g. Read for 20 minutes"
          placeholderTextColor="#A49A93"
          value={habitName}
          onChangeText={setHabitName}
        />

        <Text style={styles.inputLabel}>Choose a Category</Text>

        <View style={styles.categoryContainer}>
          {categories.map(item => (
            <Pressable
              key={item}
              style={[
                styles.categoryChip,
                category === item && styles.selectedCategoryChip,
              ]}
              onPress={() => setCategory(item)}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item && styles.selectedCategoryText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          style={styles.authPrimaryButton}
          onPress={handleSave}
        >
          <Text style={styles.authPrimaryButtonText}>
            {editingHabit ? 'Update Habit' : 'Save Habit'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={onBack}
        >
          <Text style={styles.secondaryButtonText}>
            Cancel
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
// MY HABITS SCREEN
function MyHabitsScreen({
  habits,
  onBack,
  onAddHabit,
  onEditHabit,
  onDeleteHabit,
  onToggleHabit,
}) {
  const completedCount = habits.filter(
    habit => habit.completed
  ).length;

  const remainingCount = habits.length - completedCount;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.dashboardPage}
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>
          ← Back to Dashboard
        </Text>
      </Pressable>

      <Text style={styles.dashboardEyebrow}>
        YOUR DAILY ROUTINE
      </Text>

      <Text style={styles.dashboardTitle}>
        My Habits 🌷
      </Text>

      <Text style={styles.dashboardSubtitle}>
        Progress happens one little habit at a time.
      </Text>

      {/* Habit Summary */}
      <View style={styles.statsRow}>
        <View style={styles.smallStatCard}>
          <Text style={styles.smallStatNumber}>
            {habits.length}
          </Text>
          <Text style={styles.smallStatLabel}>
            Total Habits
          </Text>
        </View>

        <View style={styles.smallStatCard}>
          <Text style={styles.smallStatNumber}>
            {completedCount}
          </Text>
          <Text style={styles.smallStatLabel}>
            Completed
          </Text>
        </View>

        <View style={styles.smallStatCard}>
          <Text style={styles.smallStatNumber}>
            {remainingCount}
          </Text>
          <Text style={styles.smallStatLabel}>
            Remaining
          </Text>
        </View>
      </View>

      {/* Habits List */}
      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardCardTitle}>
          Your Daily Goals
        </Text>

        <Text style={styles.dashboardCardSubtitle}>
          Keep showing up for yourself.
        </Text>

        {habits.length === 0 ? (
          <View style={styles.emptyHabits}>
            <Text style={styles.emptyHabitIcon}>🌱</Text>

            <Text style={styles.emptyHabitTitle}>
              Your garden is waiting!
            </Text>

            <Text style={styles.dashboardCardSubtitle}>
              You haven't added any habits yet.
              Start with one small goal.
            </Text>
          </View>
        ) : (
          habits.map(habit => (
            <View
              key={habit.id}
              style={[
                styles.habitListItem,
                habit.completed && styles.completedHabitItem,
              ]}
            >
              <Pressable
                style={styles.habitCheck}
                onPress={() => onToggleHabit(habit.id)}
              >
                <Text style={styles.habitCheckText}>
                  {habit.completed ? '✓' : '○'}
                </Text>
              </Pressable>

              <View style={styles.habitListInfo}>
                <Text
                  style={[
                    styles.habitListName,
                    habit.completed && styles.completedHabitText,
                  ]}
                >
                  {habit.name}
                </Text>

                <Text style={styles.habitListCategory}>
                  {habit.category}
                </Text>

                <Text style={styles.habitStatus}>
                  {habit.completed ? 'Completed ✨' : 'In progress'}
                </Text>
              </View>

              <View style={styles.habitActions}>
                <Pressable
                  onPress={() => onEditHabit(habit)}
                  style={styles.habitActionButton}
                >
                  <Text>✏️</Text>
                </Pressable>

                <Pressable
                  onPress={() => onDeleteHabit(habit.id)}
                  style={styles.habitActionButton}
                >
                  <Text>🗑️</Text>
                </Pressable>
              </View>
            </View>
          ))
        )}

        <Pressable
          style={styles.authPrimaryButton}
          onPress={onAddHabit}
        >
          <Text style={styles.authPrimaryButtonText}>
            + Add New Habit
          </Text>
        </Pressable>
      </View>

      <View style={styles.dashboardQuote}>
        <Text style={styles.dashboardQuoteText}>
          "Don't forget to celebrate how far you've come." 🌸
        </Text>
      </View>
    </ScrollView>
  );
}
// PROGRESS SCREEN
function ProgressScreen({ habits, onBack }) {
  const totalHabits = habits.length;

  const completedHabits = habits.filter(
    habit => habit.completed
  ).length;

  const remainingHabits = totalHabits - completedHabits;

  const progressPercentage = totalHabits > 0
    ? Math.round((completedHabits / totalHabits) * 100)
    : 0;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.dashboardPage}
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>
          ← Back to Dashboard
        </Text>
      </Pressable>

      <Text style={styles.dashboardEyebrow}>
        EVERY STEP COUNTS
      </Text>

      <Text style={styles.dashboardTitle}>
        Your Progress 🌷
      </Text>

      <Text style={styles.dashboardSubtitle}>
        Look how far you've come. Keep growing!
      </Text>

      {/* Overall Progress */}
      <View style={styles.progressMainCard}>
        <Text style={styles.progressCardTitle}>
          Overall Completion
        </Text>

        <Text style={styles.progressPercentage}>
          {progressPercentage}%
        </Text>

        <View style={styles.progressBarBackground}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${progressPercentage}%` },
            ]}
          />
        </View>

        <Text style={styles.progressDescription}>
          {completedHabits} out of {totalHabits} habits completed
        </Text>
      </View>

      {/* Progress Statistics */}
      <View style={styles.statsRow}>
        <View style={styles.smallStatCard}>
          <Text style={styles.smallStatNumber}>
            {totalHabits}
          </Text>

          <Text style={styles.smallStatLabel}>
            Total Habits
          </Text>
        </View>

        <View style={styles.smallStatCard}>
          <Text style={styles.smallStatNumber}>
            {completedHabits}
          </Text>

          <Text style={styles.smallStatLabel}>
            Completed
          </Text>
        </View>

        <View style={styles.smallStatCard}>
          <Text style={styles.smallStatNumber}>
            {remainingHabits}
          </Text>

          <Text style={styles.smallStatLabel}>
            Remaining
          </Text>
        </View>
      </View>

      {/* Individual Habit Progress */}
      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardCardTitle}>
          Habit Breakdown
        </Text>

        <Text style={styles.dashboardCardSubtitle}>
          Your current habit completion status.
        </Text>

        {habits.length === 0 ? (
          <View style={styles.emptyHabits}>
            <Text style={styles.emptyHabitIcon}>🌱</Text>

            <Text style={styles.emptyHabitTitle}>
              Your growth journey starts here!
            </Text>

            <Text style={styles.dashboardCardSubtitle}>
              Add some habits to see your progress.
            </Text>
          </View>
        ) : (
          habits.map(habit => (
            <View
              key={habit.id}
              style={styles.progressHabitRow}
            >
              <View style={styles.progressHabitInfo}>
                <Text style={styles.progressHabitName}>
                  {habit.name}
                </Text>

                <Text style={styles.habitListCategory}>
                  {habit.category}
                </Text>
              </View>

              <Text style={styles.progressHabitStatus}>
                {habit.completed ? '✓ Done' : 'Pending'}
              </Text>
            </View>
          ))
        )}
      </View>

      {/* Motivation */}
      <View style={styles.dashboardQuote}>
        <Text style={styles.dashboardQuoteText}>
          {progressPercentage === 100 && totalHabits > 0
            ? 'Amazing! You completed all your habits. Keep blooming! 🌸'
            : 'Growth is not always visible, but every small effort matters. 🌿'}
        </Text>
      </View>
    </ScrollView>
  );
}
// CALENDAR SCREEN
function CalendarScreen({ habits, onBack }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const today = new Date();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleString('default', {
    month: 'long',
  });

  const completedHabits = habits.filter(
    habit => habit.completed
  ).length;

  const changeMonth = (direction) => {
    setCurrentDate(
      new Date(year, month + direction, 1)
    );
  };

  const isToday = (day) => {
    return (
      year === today.getFullYear() &&
      month === today.getMonth() &&
      day === today.getDate()
    );
  };

  const calendarDays = [];

  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.dashboardPage}
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>
          ← Back to Dashboard
        </Text>
      </Pressable>

      <Text style={styles.dashboardEyebrow}>
        YOUR MONTHLY OVERVIEW
      </Text>

      <Text style={styles.dashboardTitle}>
        Habit Calendar 🌷
      </Text>

      <Text style={styles.dashboardSubtitle}>
        Every day is another opportunity to grow.
      </Text>

      {/* Calendar Card */}
      <View style={styles.calendarCard}>
        <View style={styles.calendarHeader}>
          <Pressable
            onPress={() => changeMonth(-1)}
            style={styles.calendarArrow}
          >
            <Text style={styles.calendarArrowText}>‹</Text>
          </Pressable>

          <Text style={styles.calendarMonth}>
            {monthName} {year}
          </Text>

          <Pressable
            onPress={() => changeMonth(1)}
            style={styles.calendarArrow}
          >
            <Text style={styles.calendarArrowText}>›</Text>
          </Pressable>
        </View>

        {/* Weekday Names */}
        <View style={styles.calendarGrid}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(
            day => (
              <View
                key={day}
                style={styles.calendarDayCell}
              >
                <Text style={styles.calendarWeekday}>
                  {day}
                </Text>
              </View>
            )
          )}
        </View>

        {/* Calendar Dates */}
        <View style={styles.calendarGrid}>
          {calendarDays.map((day, index) => (
            <View
              key={index}
              style={styles.calendarDayCell}
            >
              {day !== null && (
                <View
                  style={[
                    styles.calendarDate,
                    isToday(day) && styles.calendarToday,
                  ]}
                >
                  <Text
                    style={[
                      styles.calendarDateText,
                      isToday(day) && styles.calendarTodayText,
                    ]}
                  >
                    {day}
                  </Text>

                  {isToday(day) && (
                    <View style={styles.calendarTodayDot} />
                  )}
                </View>
              )}
            </View>
          ))}
        </View>

        <View style={styles.calendarLegend}>
          <View style={styles.calendarLegendItem}>
            <View style={styles.calendarLegendDot} />
            <Text style={styles.calendarLegendText}>
              Today
            </Text>
          </View>
        </View>
      </View>

      {/* Today's Summary */}
      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardCardTitle}>
          Today's Snapshot ✨
        </Text>

        <Text style={styles.dashboardCardSubtitle}>
          Your current habit completion
        </Text>

        <Text style={styles.calendarSummaryNumber}>
          {completedHabits} / {habits.length}
        </Text>

        <Text style={styles.dashboardCardSubtitle}>
          Habits completed
        </Text>

        <View style={styles.progressBarBackground}>
          <View
            style={[
              styles.progressBarFill,
              {
                width: `${
                  habits.length > 0
                    ? (completedHabits / habits.length) * 100
                    : 0
                }%`,
              },
            ]}
          />
        </View>
      </View>

      <View style={styles.dashboardQuote}>
        <Text style={styles.dashboardQuoteText}>
          "A new month, a new beginning, and endless chances to bloom." 🌸
        </Text>
      </View>
    </ScrollView>
  );
}
// WELLNESS SCREEN
function WellnessScreen({ onBack }) {
  const [waterGlasses, setWaterGlasses] = useState(0);

  const [wellnessTasks, setWellnessTasks] = useState({
    activity: false,
    mindfulness: false,
    sleep: false,
  });

  const toggleTask = (task) => {
    setWellnessTasks(previous => ({
      ...previous,
      [task]: !previous[task],
    }));
  };

  const completedTasks = Object.values(wellnessTasks).filter(
    Boolean
  ).length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.dashboardPage}
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={onBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>
          ← Back to Dashboard
        </Text>
      </Pressable>

      <Text style={styles.dashboardEyebrow}>
        TAKE CARE OF YOURSELF
      </Text>

      <Text style={styles.dashboardTitle}>
        Wellness Corner 🌿
      </Text>

      <Text style={styles.dashboardSubtitle}>
        Your wellbeing matters just as much as your productivity.
      </Text>

      {/* Hydration */}
      <View style={styles.wellnessCard}>
        <Text style={styles.wellnessIcon}>💧</Text>

        <Text style={styles.dashboardCardTitle}>
          Daily Hydration
        </Text>

        <Text style={styles.dashboardCardSubtitle}>
          Keep yourself refreshed throughout the day.
        </Text>

        <Text style={styles.waterCount}>
          {waterGlasses} / 8
        </Text>

        <Text style={styles.dashboardCardSubtitle}>
          Glasses of water
        </Text>

        <View style={styles.waterProgressBackground}>
          <View
            style={[
              styles.waterProgressFill,
              {
                width: `${Math.min(waterGlasses / 8, 1) * 100}%`,
              },
            ]}
          />
        </View>

        <View style={styles.waterButtons}>
          <Pressable
            style={styles.waterButton}
            onPress={() =>
              setWaterGlasses(value => Math.max(0, value - 1))
            }
          >
            <Text style={styles.waterButtonText}>−</Text>
          </Pressable>

          <Pressable
            style={styles.waterButton}
            onPress={() =>
              setWaterGlasses(value => Math.min(8, value + 1))
            }
          >
            <Text style={styles.waterButtonText}>+</Text>
          </Pressable>
        </View>
      </View>

      {/* Daily Self-Care */}
      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardCardTitle}>
          Daily Self-Care ✨
        </Text>

        <Text style={styles.dashboardCardSubtitle}>
          Little moments that make a big difference.
        </Text>

        <Pressable
          style={styles.wellnessTask}
          onPress={() => toggleTask('activity')}
        >
          <Text style={styles.wellnessTaskIcon}>👟</Text>

          <View style={{ flex: 1 }}>
            <Text style={styles.wellnessTaskTitle}>
              Daily Activity
            </Text>

            <Text style={styles.dashboardCardSubtitle}>
              Move your body and stay active.
            </Text>
          </View>

          <Text style={styles.wellnessCheck}>
            {wellnessTasks.activity ? '✓' : '○'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.wellnessTask}
          onPress={() => toggleTask('mindfulness')}
        >
          <Text style={styles.wellnessTaskIcon}>🧘</Text>

          <View style={{ flex: 1 }}>
            <Text style={styles.wellnessTaskTitle}>
              Mindful Moment
            </Text>

            <Text style={styles.dashboardCardSubtitle}>
              Take a breath and enjoy the present.
            </Text>
          </View>

          <Text style={styles.wellnessCheck}>
            {wellnessTasks.mindfulness ? '✓' : '○'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.wellnessTask}
          onPress={() => toggleTask('sleep')}
        >
          <Text style={styles.wellnessTaskIcon}>🌙</Text>

          <View style={{ flex: 1 }}>
            <Text style={styles.wellnessTaskTitle}>
              Rest & Sleep
            </Text>

            <Text style={styles.dashboardCardSubtitle}>
              Give your body the rest it deserves.
            </Text>
          </View>

          <Text style={styles.wellnessCheck}>
            {wellnessTasks.sleep ? '✓' : '○'}
          </Text>
        </Pressable>

        <View style={styles.wellnessSummary}>
          <Text style={styles.wellnessSummaryText}>
            {completedTasks} of 3 self-care activities completed
          </Text>
        </View>
      </View>

      {/* Daily Reminder */}
      <View style={styles.dashboardQuote}>
        <Text style={styles.dashboardQuoteText}>
          "You cannot pour from an empty cup. Take care of yourself first." 🌸
        </Text>
      </View>
    </ScrollView>
  );
}
// ADMIN DASHBOARD
function AdminDashboardScreen({ onBack }) {
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = [
    'Overview',
    'Users',
    'Categories',
    'Analytics',
    'Profile',
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Admin Header */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
      }}>
        <View>
          <Text style={{
            color: COLORS.maroon,
            fontSize: 24,
            fontWeight: 'bold',
          }}>
            ✿ HabitBloom
          </Text>

          <Text style={{ color: COLORS.text, fontSize: 12 }}>
            ADMIN PANEL
          </Text>
        </View>

        <Pressable onPress={onBack}>
          <Text style={{ color: COLORS.maroon, fontWeight: 'bold' }}>
            ← Home
          </Text>
        </Pressable>
      </View>

      <Text style={{
        color: COLORS.green,
        fontSize: 13,
        fontWeight: 'bold',
      }}>
        WELCOME BACK, ADMIN
      </Text>

      <Text style={{
        color: COLORS.maroon,
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 5,
      }}>
        Admin Dashboard
      </Text>

      <Text style={{
        color: COLORS.text,
        marginTop: 8,
        marginBottom: 20,
      }}>
        Manage your HabitBloom platform.
      </Text>

      {/* Admin Navigation Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 25 }}
      >
        {tabs.map(tab => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={{
              backgroundColor:
                activeTab === tab ? COLORS.maroon : COLORS.pink,
              paddingVertical: 11,
              paddingHorizontal: 16,
              borderRadius: 20,
              marginRight: 8,
            }}
          >
            <Text style={{
              color: activeTab === tab ? COLORS.white : COLORS.maroon,
              fontWeight: 'bold',
            }}>
              {tab}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Overview Section */}
      {activeTab === 'Overview' && (
        <View>
          <Text style={{
            color: COLORS.green,
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 15,
          }}>
            Platform Overview 🌿
          </Text>

          <View style={{
            backgroundColor: COLORS.sage,
            padding: 20,
            borderRadius: 18,
            marginBottom: 12,
          }}>
            <Text style={{ color: COLORS.text }}>
              Total Registered Users
            </Text>
            <Text style={{
              color: COLORS.maroon,
              fontSize: 32,
              fontWeight: 'bold',
            }}>
              128
            </Text>
          </View>

          <View style={{
            backgroundColor: COLORS.pink,
            padding: 20,
            borderRadius: 18,
            marginBottom: 12,
          }}>
            <Text style={{ color: COLORS.text }}>
            Total Habits Created
            </Text>
            <Text style={{
              color: COLORS.maroon,
              fontSize: 32,
              fontWeight: 'bold',
            }}>
              342
            </Text>
          </View>

          <View style={{
            backgroundColor: COLORS.sage,
            padding: 20,
            borderRadius: 18,
            marginBottom: 12,
          }}>
            <Text style={{ color: COLORS.text }}>
              Active Users
            </Text>
            <Text style={{
              color: COLORS.maroon,
              fontSize: 32,
              fontWeight: 'bold',
            }}>
              96
            </Text>
          </View>

          <Text style={{
            color: COLORS.text,
            fontSize: 12,
            marginTop: 10,
            fontStyle: 'italic',
          }}>
            Demo figures for UI preview only.
          </Text>
        </View>
      )}
            {/* Users Section */}
      {activeTab === 'Users' && (
        <View>
          <Text style={{
            color: COLORS.green,
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 15,
          }}>
            Manage Users 👥
          </Text>

          {[
            { id: 1, name: 'Ayesha Khan', email: 'ayesha@example.com' },
            { id: 2, name: 'Sara Ahmed', email: 'sara@example.com' },
            { id: 3, name: 'Maham Ali', email: 'maham@example.com' },
            { id: 4, name: 'Zoya Malik', email: 'zoya@example.com' },
          ].map(user => (
            <View
              key={user.id}
              style={{
                backgroundColor: COLORS.sage,
                padding: 17,
                borderRadius: 16,
                marginBottom: 12,
              }}
            >
              <Text style={{
                color: COLORS.maroon,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                {user.name}
              </Text>

              <Text style={{
                color: COLORS.text,
                fontSize: 13,
                marginTop: 5,
              }}>
                {user.email}
              </Text>

              <Text style={{
                color: COLORS.green,
                fontSize: 12,
                marginTop: 8,
              }}>
                Registered Member
              </Text>
            </View>
          ))}

          <Text style={{
            color: COLORS.text,
            fontSize: 12,
            fontStyle: 'italic',
            marginTop: 5,
          }}>
            Sample users shown for UI demonstration only.
          </Text>
        </View>
      )}
            {/* Categories Section */}
      {activeTab === 'Categories' && (
        <View>
          <Text style={{
            color: COLORS.green,
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 15,
          }}>
            Manage Categories 🌱
          </Text>

          {[
            'Health',
            'Fitness',
            'Personal Growth',
            'Mindfulness',
            'Study',
            'Lifestyle',
          ].map((category, index) => (
            <View
              key={index}
              style={{
                backgroundColor: COLORS.sage,
                padding: 18,
                borderRadius: 15,
                marginBottom: 12,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text style={{
                color: COLORS.maroon,
                fontSize: 15,
                fontWeight: 'bold',
              }}>
                {category}
              </Text>

              <Text style={{ color: COLORS.green }}>
                Active
              </Text>
            </View>
          ))}

          <Text style={{
            color: COLORS.text,
            fontSize: 12,
            fontStyle: 'italic',
            marginTop: 8,
          }}>
            Categories displayed for UI demonstration only.
          </Text>
        </View>
      )}
            {/* Analytics Section */}
      {activeTab === 'Analytics' && (
        <View>
          <Text style={{
            color: COLORS.green,
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 15,
          }}>
            Platform Analytics 📊
          </Text>

          <View style={{
            backgroundColor: COLORS.pink,
            padding: 20,
            borderRadius: 18,
            marginBottom: 15,
          }}>
            <Text style={{
              color: COLORS.text,
              fontSize: 14,
            }}>
              Weekly User Engagement
            </Text>

            <Text style={{
              color: COLORS.maroon,
              fontSize: 32,
              fontWeight: 'bold',
              marginTop: 8,
            }}>
              72%
            </Text>

            <Text style={{
              color: COLORS.text,
              fontSize: 12,
            }}>
              Sample engagement rate
            </Text>
          </View>

          <View style={{
            backgroundColor: COLORS.sage,
            padding: 20,
            borderRadius: 18,
          }}>
            <Text style={{
              color: COLORS.green,
              fontSize: 17,
              fontWeight: 'bold',
              marginBottom: 18,
            }}>
              Weekly Activity
            </Text>

            {[
              { day: 'Monday', value: 80 },
              { day: 'Tuesday', value: 65 },
              { day: 'Wednesday', value: 90 },
              { day: 'Thursday', value: 55 },
              { day: 'Friday', value: 75 },
              { day: 'Saturday', value: 45 },
              { day: 'Sunday', value: 60 },
            ].map(item => (
              <View key={item.day} style={{ marginBottom: 14 }}>
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 5,
                }}>
                  <Text style={{ color: COLORS.text }}>
                    {item.day}
                  </Text>

                  <Text style={{ color: COLORS.maroon }}>
                    {item.value}%
                  </Text>
                </View>

                <View style={{
                  height: 9,
                  backgroundColor: COLORS.white,
                  borderRadius: 10,
                  overflow: 'hidden',
                }}>
                  <View style={{
                    width: `${item.value}%`,
                    height: '100%',
                    backgroundColor: COLORS.green,
                    borderRadius: 10,
                  }} />
                </View>
              </View>
            ))}
          </View>

          <Text style={{
            color: COLORS.text,
            fontSize: 12,
            fontStyle: 'italic',
            marginTop: 12,
          }}>
            Illustrative analytics for UI preview only.
          </Text>
        </View>
      )}
            {/* Admin Profile Section */}
      {activeTab === 'Profile' && (
        <View>
          <Text style={{
            color: COLORS.green,
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 15,
          }}>
            Admin Profile 👤
          </Text>

          <View style={{
            backgroundColor: COLORS.sage,
            padding: 25,
            borderRadius: 20,
            alignItems: 'center',
          }}>
            <Text style={{ fontSize: 55 }}>
              🌸
            </Text>

            <Text style={{
              color: COLORS.maroon,
              fontSize: 21,
              fontWeight: 'bold',
              marginTop: 12,
            }}>
              HabitBloom Admin
            </Text>

            <Text style={{
              color: COLORS.text,
              fontSize: 13,
              marginTop: 6,
            }}>
              admin@habitbloom.com
            </Text>

            <View style={{
              backgroundColor: COLORS.pink,
              paddingHorizontal: 18,
              paddingVertical: 9,
              borderRadius: 20,
              marginTop: 15,
            }}>
              <Text style={{
                color: COLORS.maroon,
                fontWeight: 'bold',
              }}>
                Administrator
              </Text>
            </View>
          </View>

          <View style={{
            backgroundColor: COLORS.pink,
            padding: 18,
            borderRadius: 15,
            marginTop: 18,
          }}>
            <Text style={{
              color: COLORS.maroon,
              fontWeight: 'bold',
              fontSize: 15,
            }}>
              Account Information
            </Text>

            <Text style={{
              color: COLORS.text,
              marginTop: 10,
              lineHeight: 23,
            }}>
              Role: Administrator
              {'\n'}
              Access: Admin Dashboard
              {'\n'}
              Platform: HabitBloom
            </Text>
          </View>

          <Text style={{
            color: COLORS.text,
            fontSize: 12,
            fontStyle: 'italic',
            marginTop: 15,
          }}>
            Profile details are placeholders for UI preview.
          </Text>
        </View>
      )}
          </ScrollView>
  );
}

// HABITBLOOM STYLES
const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },

  dashboardPage: {
    padding: 20,
    paddingBottom: 45,
  },

  authContainer: {
    flexGrow: 1,
    padding: 22,
    paddingBottom: 45,
    justifyContent: 'center',
  },

  // HOME NAVIGATION
  navbar: {
    paddingVertical: 20,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },

  logo: {
    fontSize: 23,
    fontWeight: 'bold',
    color: COLORS.maroon,
  },

  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  navText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '600',
  },

  // HOME HERO
  heroSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 20,
  },

  heroContent: {
    marginBottom: 25,
  },

  eyebrow: {
    color: COLORS.maroon,
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: '700',
    marginBottom: 15,
  },

  heroTitle: {
    color: COLORS.green,
    fontSize: 39,
    lineHeight: 48,
    fontWeight: 'bold',
    marginBottom: 18,
  },

  italicTitle: {
    color: COLORS.maroon,
    fontStyle: 'italic',
  },

  heroDescription: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 25,
    marginBottom: 22,
  },

  heroButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  heroImage: {
    width: '100%',
    height: 240,
    borderRadius: 22,
  },

  // BUTTONS
  primaryButton: {
    backgroundColor: COLORS.maroon,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  primaryButtonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },

  secondaryButton: {
    backgroundColor: COLORS.sage,
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },

  secondaryButtonText: {
    color: COLORS.green,
    fontWeight: '700',
    fontSize: 13,
  },

  primaryLoginButton: {
    backgroundColor: COLORS.green,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },

  // HOME QUOTE AND FEATURES
  quoteSection: {
    margin: 20,
    padding: 24,
    backgroundColor: COLORS.pink,
    borderRadius: 18,
    alignItems: 'center',
  },

  quoteText: {
    color: COLORS.maroon,
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 27,
  },

  quoteAuthor: {
    color: COLORS.text,
    marginTop: 12,
    fontSize: 12,
  },

  featuresSection: {
    padding: 20,
  },

  sectionTitle: {
    fontSize: 25,
    color: COLORS.green,
    fontWeight: 'bold',
    marginBottom: 18,
    textAlign: 'center',
  },

  featureCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 22,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 2,
  },

  featureIcon: {
    fontSize: 35,
    marginBottom: 12,
  },

  featureTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.maroon,
    marginBottom: 8,
  },

  featureDescription: {
    fontSize: 13,
    lineHeight: 21,
    color: COLORS.text,
    textAlign: 'center',
  },

  // LOGIN AND REGISTER
  backButton: {
    marginBottom: 22,
    paddingVertical: 8,
  },

  backButtonText: {
    color: COLORS.green,
    fontSize: 14,
    fontWeight: '600',
  },

  authCard: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 23,
    elevation: 3,
  },

  authLogo: {
    color: COLORS.maroon,
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  authTitle: {
    color: COLORS.green,
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },

  authSubtitle: {
    color: COLORS.text,
    textAlign: 'center',
    lineHeight: 22,
    fontSize: 13,
    marginBottom: 25,
  },

  inputLabel: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 12,
  },

  authInput: {
    borderWidth: 1,
    borderColor: '#E6D9D3',
    borderRadius: 11,
    padding: 14,
    fontSize: 14,
    color: COLORS.text,
    backgroundColor: COLORS.cream,
  },

  authPrimaryButton: {
    backgroundColor: COLORS.maroon,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 10,
  },

  authPrimaryButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },

  authFooter: {
    color: COLORS.green,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 20,
    fontStyle: 'italic',
  },

  authSwitchText: {
    color: COLORS.maroon,
    textAlign: 'center',
    fontWeight: '600',
    marginTop: 15,
  },

  // DASHBOARD
  dashboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  dashboardLogo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.maroon,
  },

  dashboardProfile: {
    fontSize: 28,
    backgroundColor: COLORS.pink,
    borderRadius: 30,
    padding: 8,
  },

  dashboardEyebrow: {
    color: COLORS.maroon,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 10,
  },

  dashboardTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.green,
    marginBottom: 10,
  },

  dashboardWelcome: {
    backgroundColor: COLORS.sage,
    padding: 22,
    borderRadius: 20,
    marginTop: 18,
    marginBottom: 16,
  },

  dashboardGreeting: {
    fontSize: 25,
    fontWeight: 'bold',
    color: COLORS.maroon,
    marginBottom: 10,
  },

  dashboardSubtitle: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 21,
    marginBottom: 12,
  },

  dashboardEmail: {
    color: COLORS.green,
    fontSize: 12,
  },

  dashboardQuote: {
    backgroundColor: COLORS.pink,
    padding: 20,
    borderRadius: 16,
    marginVertical: 15,
  },

  dashboardQuoteText: {
    color: COLORS.maroon,
    fontSize: 14,
    lineHeight: 23,
    fontStyle: 'italic',
    textAlign: 'center',
  },

  dashboardSectionTitle: {
    color: COLORS.green,
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 12,
  },

  dashboardCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 19,
    marginVertical: 10,
    elevation: 2,
  },

  dashboardCardTitle: {
    color: COLORS.maroon,
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  dashboardCardSubtitle: {
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 19,
    marginBottom: 12,
  },

  dashboardGoal: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
    marginVertical: 5,
  },

  dashboardProgress: {
    fontSize: 40,
    color: COLORS.green,
    fontWeight: 'bold',
    marginTop: 15,
  },

  dashboardStatHint: {
    fontSize: 10,
    color: COLORS.text,
    letterSpacing: 2,
  },

  dashboardWellnessCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
    elevation: 1,
  },

  dashboardStatIcon: {
    fontSize: 28,
    marginRight: 15,
  },

  dashboardLogout: {
    backgroundColor: COLORS.pink,
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginTop: 30,
  },

  dashboardLogoutText: {
    color: COLORS.maroon,
    fontWeight: 'bold',
  },

  // DASHBOARD NAVIGATION
  featureNavButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.sage,
    padding: 15,
    borderRadius: 12,
    marginTop: 12,
  },

  featureNavIcon: {
    fontSize: 22,
    marginRight: 13,
  },

  featureNavText: {
    flex: 1,
    color: COLORS.green,
    fontSize: 14,
    fontWeight: '700',
  },

  featureNavArrow: {
    color: COLORS.maroon,
    fontSize: 20,
  },

  // HABIT CATEGORIES
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
    marginTop: 8,
  },

  categoryChip: {
    backgroundColor: COLORS.sage,
    paddingVertical: 10,
    paddingHorizontal: 13,
    borderRadius: 20,
  },

  selectedCategoryChip: {
    backgroundColor: COLORS.maroon,
  },

  categoryText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '600',
  },

  selectedCategoryText: {
    color: COLORS.white,
  },

  // HABIT SUMMARY
  statsRow: {
    flexDirection: 'row',
    gap: 9,
    marginVertical: 20,
  },

  smallStatCard: {
    flex: 1,
    backgroundColor: COLORS.sage,
    paddingVertical: 18,
    paddingHorizontal: 5,
    borderRadius: 15,
    alignItems: 'center',
  },

  smallStatNumber: {
    fontSize: 25,
    fontWeight: 'bold',
    color: COLORS.maroon,
  },

  smallStatLabel: {
    color: COLORS.text,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 5,
  },

  // HABIT LIST
  emptyHabits: {
    alignItems: 'center',
    paddingVertical: 30,
  },

  emptyHabitIcon: {
    fontSize: 45,
    marginBottom: 12,
  },

  emptyHabitTitle: {
    color: COLORS.maroon,
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  habitListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cream,
    borderRadius: 13,
    padding: 12,
    marginTop: 12,
  },

  completedHabitItem: {
    backgroundColor: COLORS.sage,
  },

  habitCheck: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: COLORS.pink,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  habitCheckText: {
    color: COLORS.maroon,
    fontSize: 19,
    fontWeight: 'bold',
  },

  habitListInfo: {
    flex: 1,
  },

  habitListName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: 'bold',
  },

  completedHabitText: {
    textDecorationLine: 'line-through',
  },

  habitListCategory: {
    color: COLORS.green,
    fontSize: 11,
    marginTop: 4,
  },

  habitStatus: {
    color: COLORS.maroon,
    fontSize: 10,
    marginTop: 4,
  },

  habitActions: {
    flexDirection: 'row',
    gap: 8,
  },

  habitActionButton: {
    padding: 7,
  },

  // PROGRESS
  progressMainCard: {
    backgroundColor: COLORS.sage,
    padding: 23,
    borderRadius: 20,
    marginTop: 20,
    alignItems: 'center',
  },

  progressCardTitle: {
    color: COLORS.green,
    fontSize: 17,
    fontWeight: 'bold',
  },

  progressPercentage: {
    color: COLORS.maroon,
    fontSize: 52,
    fontWeight: 'bold',
    marginVertical: 15,
  },

  progressBarBackground: {
    height: 12,
    width: '100%',
    backgroundColor: '#E8DCD4',
    borderRadius: 20,
    overflow: 'hidden',
    marginVertical: 12,
  },

  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.green,
    borderRadius: 20,
  },

  progressDescription: {
    color: COLORS.text,
    fontSize: 12,
    marginTop: 7,
  },

  progressHabitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E7E0',
  },

  progressHabitInfo: {
    flex: 1,
  },

  progressHabitName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },

  progressHabitStatus: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: 'bold',
  },

  // CALENDAR
  calendarCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 15,
    marginTop: 20,
    elevation: 2,
  },

  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  calendarArrow: {
    backgroundColor: COLORS.pink,
    width: 36,
    height: 36,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  calendarArrowText: {
    color: COLORS.maroon,
    fontSize: 26,
    lineHeight: 30,
  },

  calendarMonth: {
    color: COLORS.green,
    fontSize: 18,
    fontWeight: 'bold',
  },

  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  calendarDayCell: {
    width: '14.2857%',
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },

  calendarWeekday: {
    color: COLORS.maroon,
    fontSize: 11,
    fontWeight: 'bold',
  },

  calendarDate: {
    width: 34,
    height: 34,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  calendarToday: {
    backgroundColor: COLORS.maroon,
  },

  calendarDateText: {
    color: COLORS.text,
    fontSize: 13,
  },

  calendarTodayText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },

  calendarTodayDot: {
    width: 4,
    height: 4,
    backgroundColor: COLORS.white,
    borderRadius: 5,
    marginTop: 1,
  },

  calendarLegend: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'center',
  },

  calendarLegendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  calendarLegendDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.maroon,
    marginRight: 7,
  },

  calendarLegendText: {
    color: COLORS.text,
    fontSize: 11,
  },

  calendarSummaryNumber: {
    fontSize: 38,
    color: COLORS.maroon,
    fontWeight: 'bold',
    marginTop: 12,
  },

  // WELLNESS
  wellnessCard: {
    backgroundColor: COLORS.sage,
    borderRadius: 20,
    padding: 22,
    marginTop: 20,
    alignItems: 'center',
  },

  wellnessIcon: {
    fontSize: 40,
    marginBottom: 10,
  },

  waterCount: {
    color: COLORS.maroon,
    fontSize: 42,
    fontWeight: 'bold',
    marginTop: 15,
  },

  waterProgressBackground: {
    height: 12,
    width: '100%',
    backgroundColor: '#D8DED0',
    borderRadius: 20,
    overflow: 'hidden',
    marginVertical: 15,
  },

  waterProgressFill: {
    height: '100%',
    backgroundColor: COLORS.green,
    borderRadius: 20,
  },

  waterButtons: {
    flexDirection: 'row',
    gap: 25,
    marginTop: 10,
  },

  waterButton: {
    width: 48,
    height: 48,
    borderRadius: 25,
    backgroundColor: COLORS.maroon,
    justifyContent: 'center',
    alignItems: 'center',
  },

  waterButtonText: {
    color: COLORS.white,
    fontSize: 27,
    fontWeight: 'bold',
  },

  wellnessTask: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cream,
    padding: 14,
    borderRadius: 13,
    marginTop: 13,
  },

  wellnessTaskIcon: {
    fontSize: 25,
    marginRight: 12,
  },

  wellnessTaskTitle: {
    color: COLORS.green,
    fontSize: 14,
    fontWeight: 'bold',
  },

  wellnessCheck: {
    color: COLORS.maroon,
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10,
  },

  wellnessSummary: {
    backgroundColor: COLORS.pink,
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
  },

  wellnessSummaryText: {
    color: COLORS.maroon,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 12,
  },

});