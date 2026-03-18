import { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Role() {
  const rolesList = [
    'Administrative',
    'Manager',
    'Intern',
    'Backend Developer',
    'Frontend Developer',
    'Software Tester',
  ];

  const [selected, setSelected] = useState([]);

  const selectRole = role => {
    if (selected.includes(role)) {
      setSelected(selected.filter(item => item !== role)); // remove
    } else {
      setSelected([...selected, role]); // add
    }
  };
  return (
    <>
      <View style={styles.content}>
        <TouchableOpacity
          style={{ flexDirection: 'row' }}
          onPress={() => selectRole('Administrative')}
        >
          <Text style={styles.txt}>Administrative</Text>
          <Image
            source={
              selected.includes('Administrative')
                ? require('../assests/check-circle.png')
                : require('../assests/circle.png')
            }
            style={styles.circleimg}
          />
        </TouchableOpacity>

        <TouchableOpacity  onPress={() => selectRole('Manager')}>
          <Text style={styles.txt}>Manager</Text>
          <Image
            source={
              selected.includes('Manager')
                ? require('../assests/check-circle.png')
                : require('../assests/circle.png')
            }
            style={styles.circleimg}
          />
        </TouchableOpacity>

        <TouchableOpacity  onPress={() => selectRole('Intern')}>
          <Text style={styles.txt}>Intern</Text>
          <Image
            source={
              selected.includes('Intern')
                ? require('../assests/check-circle.png')
                : require('../assests/circle.png')
            }
            style={styles.circleimg}
          />
        </TouchableOpacity>

        <TouchableOpacity  onPress={() => selectRole('Backend Developer')}>
          <Text style={styles.txt}>Backend Developer</Text>
          <Image
            source={
              selected.includes('Backend Developer')
                ? require('../assests/check-circle.png')
                : require('../assests/circle.png')
            }
            style={styles.circleimg}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => selectRole('Frontend Developer')}>
          <Text style={styles.txt}>Frontend Developer</Text>
          <Image
            source={
              selected.includes('Frontend Developer')
                ? require('../assests/check-circle.png')
                : require('../assests/circle.png')
            }
            style={styles.circleimg}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => selectRole('Software Tester')}>
          <Text style={styles.txt}>Software Tester</Text>
          <Image
            source={
              selected.includes('Software Tester')
                ? require('../assests/check-circle.png')
                : require('../assests/circle.png')
            }
            style={styles.circleimg}
          />
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  txt: {
    borderWidth: 1,
    margin: 5,
    borderColor: 'pink',
    height: 40,
    width: 350,
    backgroundColor: 'rgba(61, 110, 110, 0.6)',
    borderRadius: 30,
    color: 'white',
    // marginTop:
    paddingTop: 10,
    paddingLeft: 10,
  },
  content: {
    margin: 20,
  },
  tick: {
    height: 23,
    width: 23,
    position: 'absolute',
  },
  circleimg: {
    height: 22,
    width: 22,
    position: 'absolute',
    marginLeft: 300,
    marginTop: 12,
  },
});
