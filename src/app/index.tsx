import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* HERO SECTION */}
      <View style={styles.hero}>
        <View style={styles.heroText}>

          <Text style={styles.name}>
            Elisha Mae{'\n'}Estavas
          </Text>

          <Text style={styles.role}>
            Student & Future Developer
          </Text>

          <Text style={styles.introduction}>
            I enjoy learning technology, programming,
            and creating useful applications.
          </Text>

          <Pressable
          onPress={() =>
            Linking.openURL(
              'https://github.com/eestavas051806'
            )
          }
          style={styles.githubButton}
        >
          <Text style={styles.githubText}>
            GitHub
          </Text>
        </Pressable>

      </View>
       

        <Image
          source={require('../../assets/images/elisha.jpg')}
          style={styles.profileImage}
        />
      </View>

      {/* ABOUT ME */}
      <View style={styles.section}>
        <Text style={styles.heading}>About Me</Text>

        <Text style={styles.description}>
          I am passionate about learning new things, especially
          in programming and information technology. I enjoy
          exploring different technologies and improving my
          skills through projects.
        </Text>
      </View>

      {/* SKILLS */}
      <View style={styles.section}>
        <Text style={styles.heading}>My Skills</Text>

        <View style={styles.cardContainer}>

          <View style={styles.skillCard}>
            <Text style={styles.skillIcon}>JS</Text>
            <Text style={styles.skillTitle}>JavaScript</Text>
            <Text style={styles.skillText}>
              Web programming
            </Text>
          </View>

          <View style={styles.skillCard}>
            <Text style={styles.skillIcon}>RN</Text>
            <Text style={styles.skillTitle}>React Native</Text>
            <Text style={styles.skillText}>
              Mobile development
            </Text>
          </View>

          <View style={styles.skillCard}>
            <Text style={styles.skillIcon}>C#</Text>
            <Text style={styles.skillTitle}>C#</Text>
            <Text style={styles.skillText}>
              Application development
            </Text>
          </View>

          <View style={styles.skillCard}>
            <Text style={styles.skillIcon}>DB</Text>
            <Text style={styles.skillTitle}>SQL / Database</Text>
            <Text style={styles.skillText}>
              Basic database skills
            </Text>
          </View>

        </View>
      </View>

      {/* HOBBIES */}
      <View style={styles.section}>
        <Text style={styles.heading}>My Hobbies</Text>

        <View style={styles.hobbyContainer}>

          <View style={styles.hobbyItem}>
            <Text style={styles.hobbyIcon}>♪</Text>
            <Text style={styles.hobbyText}>Listening to Music</Text>
          </View>

          <View style={styles.hobbyItem}>
            <Text style={styles.hobbyIcon}>⌨</Text>
            <Text style={styles.hobbyText}>Using Technology</Text>
          </View>

          <View style={styles.hobbyItem}>
            <Text style={styles.hobbyIcon}>+</Text>
            <Text style={styles.hobbyText}>Creating Projects</Text>
          </View>

          <View style={styles.hobbyItem}>
            <Text style={styles.hobbyIcon}>✦</Text>
            <Text style={styles.hobbyText}>Learning New Things</Text>
          </View>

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

        <Text style={styles.email}>
          elishamae@example.com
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
    backgroundColor: '#F8FAFC',
    paddingBottom: 40,
  },

  /* HERO */
  hero: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 35,
    paddingVertical: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 430,
  },

  heroText: {
    flex: 1,
    paddingRight: 20,
  },

  smallTitle: {
    color: '#60A5FA',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 12,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: 'bold',
    lineHeight: 48,
  },

  role: {
    color: '#93C5FD',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 15,
  },

  introduction: {
    color: '#CBD5E1',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 18,
  },

  githubButton: {
  backgroundColor: '#FFFFFF',
  paddingVertical: 12,
  paddingHorizontal: 28,
  borderRadius: 25,
  marginTop: 20,
  alignSelf: 'flex-start',
},

githubText: {
  color: '#2563EB',
  fontSize: 16,
  fontWeight: 'bold',
},

  profileImage: {
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 6,
    borderColor: '#2563EB',
  },

  /* SECTIONS */
  section: {
    marginHorizontal: 28,
    marginTop: 25,
    padding: 28,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },

  sectionNumber: {
    color: '#2563EB',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 5,
  },

  heading: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  description: {
    color: '#475569',
    fontSize: 16,
    lineHeight: 26,
  },

  /* SKILLS */
  cardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },

  skillCard: {
    width: '47%',
    backgroundColor: '#EFF6FF',
    padding: 18,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },

  skillIcon: {
    color: '#2563EB',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  skillTitle: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: 'bold',
  },

  skillText: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 5,
  },

  /* HOBBIES */
  hobbyContainer: {
    gap: 12,
  },

  hobbyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 15,
    borderRadius: 12,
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
    fontSize: 16,
    fontWeight: '600',
  },

  /* CONTACT */
  contact: {
    marginHorizontal: 28,
    marginTop: 25,
    padding: 35,
    backgroundColor: '#2563EB',
    borderRadius: 20,
    alignItems: 'center',
  },

  contactTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 5,
  },

  contactText: {
    color: '#DBEAFE',
    fontSize: 15,
    marginTop: 10,
    textAlign: 'center',
  },

  email: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
  },

  /* FOOTER */
  footer: {
    color: '#64748B',
    textAlign: 'center',
    fontSize: 13,
    marginTop: 25,
  },

});