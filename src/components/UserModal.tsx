import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Toast from "react-native-toast-message";

import CommonText from "./CommonText";
import CustomButton from "./CustomButton";
import CustomTextInput from "./CustomTextInput";
import { colors } from "../utils/colors";
import { horizontalScale, verticalScale } from "../utils/responsiveSize";
import { strings } from "../utils/strings";
import { typography } from "../utils/typography";
import { validateEmail } from "../utils/helper";

export type UserModalInitialValues = {
  id?: number;
  firstName?: string;
  lastName?: string;
  email?: string;
};

export type UserModalPayload =
  | { mode: "add"; firstName: string; lastName: string; email: string }
  | {
      mode: "edit";
      id: number;
      firstName: string;
      lastName: string;
      email: string;
    };

type Props = {
  visible: boolean;
  initialValues: UserModalInitialValues | null; // null => add mode
  onClose: () => void;
  onSubmit: (payload: UserModalPayload) => Promise<void>;
};

const UserModal: React.FC<Props> = ({
  visible,
  initialValues,
  onClose,
  onSubmit,
}) => {
  const isEdit = !!initialValues?.id;

  const [saving, setSaving] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const [firstNameFocused, setFirstNameFocused] = useState(false);
  const [lastNameFocused, setLastNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);

  const canSubmit = useMemo(() => {
    return !!firstName.trim() && !!lastName.trim() && !!email.trim();
  }, [email, firstName, lastName]);

  useEffect(() => {
    if (!visible) return;
    setFirstName(initialValues?.firstName ?? "");
    setLastName(initialValues?.lastName ?? "");
    setEmail(initialValues?.email ?? "");
    setFirstNameFocused(false);
    setLastNameFocused(false);
    setEmailFocused(false);
  }, [initialValues, visible]);

  const close = () => {
    if (saving) return;
    onClose();
  };

  const handleSubmit = async () => {
    const fn = firstName.trim();
    const ln = lastName.trim();
    const em = email.trim();

    if (!fn) {
      Toast.show({ type: strings.error, text1: strings.firstNameRequired });
      return;
    }
    if (!ln) {
      Toast.show({ type: strings.error, text1: strings.lastNameRequired });
      return;
    }
    if (!em) {
      Toast.show({ type: strings.error, text1: strings.emailRequired });
      return;
    }
    if (!validateEmail(em)) {
      Toast.show({ type: strings.error, text1: strings.validEmail });
      return;
    }

    setSaving(true);
    Keyboard.dismiss();
    try {
      if (isEdit) {
        const id = initialValues?.id;
        if (!id) throw new Error(strings.somethingWentWrong);

        await onSubmit({
          mode: "edit",
          id,
          firstName: fn,
          lastName: ln,
          email: em,
        });

        Toast.show({ type: strings.success, text1: strings.userUpdated });
      } else {
        await onSubmit({ mode: "add", firstName: fn, lastName: ln, email: em });
        Toast.show({ type: strings.success, text1: strings.userAdded });
      }

      close();
    } catch (error: any) {
      Toast.show({
        type: strings.error,
        text1: error?.message ?? strings.somethingWentWrong,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={close}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.modalBackdrop}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.modalKeyboardAvoid}
          >
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <CommonText
                  message={isEdit ? strings.editUser : strings.addUser}
                  textStyle={[typography.DMSansBold18]}
                />
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={close}
                  style={styles.modalCloseBtn}
                  disabled={saving}
                >
                  <CommonText
                    message={strings.close}
                    textStyle={[
                      typography.DMSansSemiBold14,
                      { color: colors.gray },
                    ]}
                  />
                </TouchableOpacity>
              </View>

              <View style={styles.modalForm}>
                <CustomTextInput
                  label={strings.firstName}
                  placeholder={strings.firstName}
                  value={firstName}
                  onChangeText={setFirstName}
                  labelStyle={[typography.DMSansSemiBold16]}
                  textInputStyle={[
                    styles.modalInput,
                    {
                      borderColor: firstNameFocused
                        ? colors.darkSkyBlue
                        : colors.veryLightGray,
                    },
                  ]}
                  onFocus={() => setFirstNameFocused(true)}
                  onBlur={() => setFirstNameFocused(false)}
                />

                <CustomTextInput
                  label={strings.lastName}
                  placeholder={strings.lastName}
                  value={lastName}
                  onChangeText={setLastName}
                  labelStyle={[typography.DMSansSemiBold16]}
                  textInputStyle={[
                    styles.modalInput,
                    {
                      borderColor: lastNameFocused
                        ? colors.darkSkyBlue
                        : colors.veryLightGray,
                    },
                  ]}
                  onFocus={() => setLastNameFocused(true)}
                  onBlur={() => setLastNameFocused(false)}
                />

                <CustomTextInput
                  label={strings.email}
                  placeholder={strings.emailPlaceholder}
                  value={email}
                  onChangeText={setEmail}
                  email
                  labelStyle={[typography.DMSansSemiBold16]}
                  textInputStyle={[
                    styles.modalInput,
                    {
                      borderColor: emailFocused
                        ? colors.darkSkyBlue
                        : colors.veryLightGray,
                    },
                  ]}
                  onFocus={() => setEmailFocused(true)}
                  onBlur={() => setEmailFocused(false)}
                  keyboardType="email-address"
                />

                <CustomButton
                  title={saving ? "" : isEdit ? strings.update : strings.save}
                  titleStyle={[
                    typography.DMSansSemiBold14,
                    { color: colors.white },
                  ]}
                  startIcon={
                    saving ? (
                      <ActivityIndicator size="small" color={colors.white} />
                    ) : null
                  }
                  buttonStyle={[
                    styles.saveBtn,
                    {
                      backgroundColor: canSubmit ? colors.royalBlue : colors.gray,
                    },
                  ]}
                  onPress={handleSubmit}
                  disabled={saving || !canSubmit}
                />
              </View>
            </View>
          </KeyboardAvoidingView>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default UserModal;

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    paddingHorizontal: horizontalScale(16),
  },
  modalKeyboardAvoid: {
    width: "100%",
  },
  modalCard: {
    backgroundColor: colors.white,
    borderRadius: 14,
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(16),
  },
  modalCloseBtn: {
    paddingVertical: verticalScale(6),
    paddingHorizontal: horizontalScale(8),
  },
  modalForm: {
    gap: verticalScale(14),
  },
  modalInput: {
    borderWidth: 1,
  },
  saveBtn: {
    marginTop: verticalScale(6),
    justifyContent: "center",
  },
});

