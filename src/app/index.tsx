import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function HomeScreen() {
  const openGitHub = () => {
    Linking.openURL('https://github.com/eestavas051806');
  };

  const openFacebook = () => {
    Linking.openURL(
      'https://www.facebook.com/elishamaeestavas.managat'
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HERO SECTION */}
      <View style={styles.hero}>
        <Image
          source={require('../../assets/images/elisha.jpg')}
          style={styles.profileImage}
        />

        <Text style={styles.name}>
          Elisha Mae Estavas
        </Text>

        <Text style={styles.role}>
          Student & Future Developer
        </Text>

        <Text style={styles.introduction}>
          I enjoy learning technology, programming,
          and creating useful applications. And also i like to travel in different cities.
        </Text>

        {/* SOCIAL BUTTONS */}
        <View style={styles.buttonContainer}>
          <Pressable
            style={styles.githubButton}
            onPress={openGitHub}
          >
            <Text style={styles.githubText}>
              GitHub
            </Text>
          </Pressable>

          <Pressable
            style={styles.facebookButton}
            onPress={openFacebook}
          >
            <Text style={styles.facebookText}>
              Facebook
            </Text>
          </Pressable>
        </View>
      </View>

      {/* ABOUT ME */}
      <View style={styles.section}>
        <Text style={styles.heading}>
          About Me
        </Text>

        <Text style={styles.description}>
          I am passionate about learning new things,
          especially in programming and information
          technology. I enjoy exploring different
          technologies and improving my skills through
          projects.
        </Text>
      </View>

      {/* SKILLS */}
      <View style={styles.section}>
        <Text style={styles.heading}>
          My Skills
        </Text>

        <View style={styles.card}>
          <Text style={styles.skillIcon}>
            JS
          </Text>

          <Text style={styles.cardTitle}>
            JavaScript
          </Text>

          <Text style={styles.cardText}>
            Web programming
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.skillIcon}>
            RN
          </Text>

          <Text style={styles.cardTitle}>
            React Native
          </Text>

          <Text style={styles.cardText}>
            Mobile development
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.skillIcon}>
            C#
          </Text>

          <Text style={styles.cardTitle}>
            C#
          </Text>

          <Text style={styles.cardText}>
            Application development
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.skillIcon}>
            DB
          </Text>

          <Text style={styles.cardTitle}>
            SQL / Database
          </Text>

          <Text style={styles.cardText}>
            Basic database skills
          </Text>
        </View>
      </View>

      {/* HOBBIES */}
      <View style={styles.section}>
        <Text style={styles.heading}>
          My Hobbies
        </Text>

        <View style={styles.hobby}>
          <Text style={styles.hobbyIcon}>
            ♪
          </Text>

          <Text style={styles.hobbyText}>
            Listening to Music
          </Text>
        </View>

        <View style={styles.hobby}>
          <Text style={styles.hobbyIcon}>
            ⌨
          </Text>

          <Text style={styles.hobbyText}>
            Using Technology
          </Text>
        </View>

        <View style={styles.hobby}>
          <Text style={styles.hobbyIcon}>
            +
          </Text>

          <Text style={styles.hobbyText}>
            Creating Projects
          </Text>
        </View>

        <View style={styles.hobby}>
          <Text style={styles.hobbyIcon}>
            ✦
          </Text>

          <Text style={styles.hobbyText}>
            Learning New Things
          </Text>
        </View>
      </View>

      {/* CONTACT */}
      <View style={styles.contact}>
        <Text style={styles.contactTitle}>
          Let's Connect
        </Text>

        <Text style={styles.contactText}>
          Thank you for visiting my portfolio!
        </Text>

        <Text style={styles.contactInfo}>
          Email
        </Text>

        <Text style={styles.email}>
          elishamae@example.com
        </Text>

        <Text style={styles.contactInfo}>
          GitHub
        </Text>

        <Text style={styles.contactValue}>
          github.com/eestavas051806
        </Text>

        <Text style={styles.contactInfo}>
          Facebook
        </Text>

        <Text style={styles.contactValue}>
          facebook.com/elishamaeestavas.managat
        </Text>

        <Text style={styles.contactInfo}>
          Phone
        </Text>

        <Text style={styles.contactValue}>
          09XXXXXXXXX
        </Text>
      </View>

      {/* FOOTER */}
      <Text style={styles.footer}>
        © 2026 Elisha Mae Estavas
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  /* MAIN CONTAINER */
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  /* HERO */
  hero: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 30,
    paddingVertical: 50,
    alignItems: 'center',
  },

  profileImage: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 6,
    borderColor: '#2563EB',
    marginBottom: 25,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  role: {
    color: '#93C5FD',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
  },

  introduction: {
    color: '#CBD5E1',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 15,
    textAlign: 'center',
    maxWidth: 350,
  },

  /* BUTTONS */
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 25,
    gap: 12,
  },

  githubButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
  },

  githubText: {
    color: '#2563EB',
    fontSize: 16,
    fontWeight: 'bold',
  },

  facebookButton: {
    backgroundColor: '#1877F2',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
  },

  facebookText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  /* SECTIONS */
  section: {
    marginHorizontal: 20,
    marginTop: 20,
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    elevation: 3,
  },

  heading: {
    color: '#0F172A',
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  description: {
    color: '#475569',
    fontSize: 15,
    lineHeight: 25,
  },

  /* SKILLS */
  card: {
    backgroundColor: '#EFF6FF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },

  skillIcon: {
    color: '#2563EB',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  cardTitle: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: 'bold',
  },

  cardText: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 5,
  },

  /* HOBBIES */
  hobby: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },

  hobbyIcon: {
    color: '#2563EB',
    fontSize: 22,
    fontWeight: 'bold',
    width: 40,
  },

  hobbyText: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '600',
  },

  /* CONTACT */
  contact: {
    marginHorizontal: 20,
    marginTop: 20,
    padding: 30,
    backgroundColor: '#2563EB',
    borderRadius: 18,
    alignItems: 'center',
  },

  contactTitle: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: 'bold',
  },

  contactText: {
    color: '#DBEAFE',
    fontSize: 14,
    marginTop: 10,
    textAlign: 'center',
  },

  contactInfo: {
    color: '#DBEAFE',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 18,
  },

  email: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 5,
  },

  contactValue: {
    color: '#FFFFFF',
    fontSize: 15,
    marginTop: 5,
    textAlign: 'center',
  },

  /* FOOTER */
  footer: {
    color: '#64748B',
    textAlign: 'center',
    fontSize: 13,
    marginTop: 22,
    marginBottom: 30,
  },
});