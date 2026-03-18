import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  ScrollView,
} from "react-native";

import React from "react";
import { Picker } from "@react-native-picker/picker";
import { Formik } from "formik";
import * as Yup from "yup";

import {
  createUser,
  updateUser,
  deleteUser,
} from "../services/userApi";

export default function UserForm({ navigation, route }) {

  const item = route?.params?.item;
  const isEdit = item ? true : false;

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("Enter valid email")
      .required("Email is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone is required"),
    role: Yup.string().required("Role is required"),
    status: Yup.string().required("Status is required"),
  });

  const handleSave = async (values) => {
  try {
    const newData = {
      ...values,
      avatar: values.avatar
    };

    if (isEdit) {
      await updateUser(item.id, newData);
    } else {
      await createUser(newData);
    }

    navigation.goBack(); 
  } catch (error) {
    console.log("SAVE ERROR:", error);
  }
};

  const removeUser = async () => {
    if (!isEdit) return;
    await deleteUser(item.id);
    navigation.navigate("All Users");
  };

  return (
    <Formik
      initialValues={{
        name: item?.name || "",
        email: item?.email || "",
        phone: item?.phone || "",
        role: item?.role || "",
        status: item?.status || "Active",
      }}
      validationSchema={validationSchema}
      onSubmit={(values) => handleSave(values)}>

      {({ handleChange, handleSubmit, values, errors, touched }) => (
        <View style={styles.container}>
          <StatusBar hidden={true} />

          {/* HEADER */}
          <View style={styles.headview}>
            <Text onPress={() => navigation.navigate("All Users")}>
              Cancel
            </Text>

            <Text style={styles.heading}>
              {isEdit ? "Edit User" : "Add User"}
            </Text>

            <TouchableOpacity style={styles.savebtn} onPress={handleSubmit}>
              <Text style={styles.saveText}>
                {isEdit ? "Update" : "Save"}
              </Text>
            </TouchableOpacity>

          </View>

          <ScrollView>


            <View style={styles.editavt}>

              <Image
                source={
                  isEdit
                    ? { uri: item.avatar }
                    : require('../assests/img1.jpg')
                }
                style={styles.imgstl}
              />

            </View>

            {/* NAME */}
            <View style={styles.divider} />
            <Text>Full Name</Text>
            <TextInput
              placeholder="John Smith"
              style={styles.input}
              value={values.name}
              onChangeText={handleChange("name")}
            />

            {touched.name && errors.name && (
              <Text style={styles.err}>{errors.name}</Text>
            )}

            {/* EMAIL */}
            <View style={styles.divider} />
            <Text>Email</Text>
            <TextInput
              placeholder="john@email.com"
              style={styles.input}
              value={values.email}
              onChangeText={handleChange("email")}
              keyboardType="email-address"
            />

            {touched.email && errors.email && (
              <Text style={styles.err}>{errors.email}</Text>
            )}

            {/* ROLE */}
            <View style={styles.divider} />
            <View style={styles.row}>
              <Text>Role</Text>
              <View style={styles.dropdown}>

                <Picker
                  selectedValue={values.role}
                  onValueChange={handleChange("role")}
                >
                  <Picker.Item label="Administrative" value="Administrative" />
                  <Picker.Item label="Manager" value="Manager" />
                  <Picker.Item label="Intern" value="Intern" />
                  <Picker.Item label="Backend Developer" value="Backend Developer" />
                  <Picker.Item label="Frontend Developer" value="Frontend Developer" />
                  <Picker.Item label="Software Tester" value="Software Tester" />
                </Picker>
              </View>

            </View>

            {touched.role && errors.role && (
              <Text style={styles.err}>{errors.role}</Text>
            )}

            {/* PHONE */}
            <View style={styles.divider} />
            <View style={styles.row}>
              <Text>Phone Number</Text>
              <TextInput
                placeholder="1234567890"
                style={styles.smallInput}
                value={values.phone}
                onChangeText={handleChange("phone")}
                keyboardType="numeric"
              />
            </View>

            {touched.phone && errors.phone && (
              <Text style={styles.err}>{errors.phone}</Text>
            )}

            {/* STATUS */}
            <View style={styles.divider} />
            <View style={styles.row}>
              <Text>Status</Text>
              <View style={styles.dropdown}>
                <Picker
                  selectedValue={values.status}
                  onValueChange={handleChange("status")}
                >
                  <Picker.Item label="Active" value="Active" />
                  <Picker.Item label="Inactive" value="Inactive" />
                </Picker>
              </View>
            </View>

            {/* DELETE BUTTON */}
            {isEdit && (
              <>
                <View style={styles.divider} />
                <TouchableOpacity
                  style={styles.btn}
                  onPress={removeUser}
                >
                  <Text style={styles.btnText}>
                    Delete User
                  </Text>
                </TouchableOpacity>
              </>
            )}

          </ScrollView>

        </View>

      )}

    </Formik>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
  },

  heading: {
    fontSize: 20,
    fontWeight: "bold",
  },

  divider: {
    height: 0.5,
    backgroundColor: "grey",
    marginVertical: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dropdown: {
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 6,
    width: 170,
  },

  smallInput: {
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 6,
    width: 170,
    padding: 8,
  },

  btn: {
    backgroundColor: "red",
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    marginTop: 20,
  },

  btnText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

  editavt: {
    backgroundColor: "#D9D9D9",
    borderRadius: 150,
    height: 150,
    width: 150,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 20,
  },

  imgstl: {
    height: 150,
    width: 150,
    borderRadius: 150,
  },

  headview: {
    height: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  savebtn: {
    backgroundColor: "blue",
    height: 30,
    width: 65,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  saveText: {
    color: "white",
    fontWeight: "bold",
  },

  err: {
    color: "red",
    marginBottom: 10,
  },
});
