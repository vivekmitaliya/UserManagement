import { useEffect, useState } from "react";
import { Image, TouchableOpacity, View } from "react-native";
import SafeAreaContainer from "../../components/SafeAreaContainer";
import { colors } from "../../utils/colors";
import CommonText from "../../components/CommonText";
import styles from "./styles";
import { strings } from "../../utils/strings";
import { typography } from "../../utils/typography";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Entypo";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/RootStackParamList";
import { verticalScale } from "../../utils/responsiveSize";

type UserDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "UserDetailScreen"
>;

type UserDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  "UserDetailScreen"
>;

const UserDetailScreen = () => {
  const route = useRoute<UserDetailScreenRouteProp>();
  const navigation = useNavigation<UserDetailScreenNavigationProp>();
  const [userDetails, setUserDetails] = useState<
    RootStackParamList["UserDetailScreen"]["data"] | null
  >(null);

  useEffect(() => {
    setUserDetails(route.params?.data ?? null);
  }, [route.params]);

  return (
    <SafeAreaContainer backgroundColor={colors.white}>
      <View style={styles.mainView}>
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.6}
            style={styles.backBtnView}
            onPress={() => {
              navigation.goBack();
            }}
          >
            <Icon name="chevron-thin-left" size={18} color={colors.black} />
          </TouchableOpacity>
          <CommonText
            message={`${userDetails?.firstName} ${userDetails?.lastName}`}
            textStyle={[typography.DMSansBold18, { textAlign: "center" }]}
          />
        </View>

        <View style={styles.userNameView}>
          <Image
            source={{ uri: userDetails?.image }}
            resizeMode="cover"
            style={styles.userImg}
          />

          <View style={{ gap: verticalScale(4) }}>
            <CommonText
              message={`${userDetails?.firstName} ${userDetails?.lastName}`}
              textStyle={[typography.DMSansSemiBold16]}
            />
            <CommonText
              message={userDetails?.email}
              textStyle={[typography.DMSansMedium14, { color: colors.gray }]}
            />
          </View>
        </View>

        <View style={styles.userDetailsView}>
          <CommonText
            message={strings.personalInformation}
            textStyle={[typography.DMSansSemiBold16, styles.title]}
          />
          <CommonText
            message={`${strings.contactNo}: ${userDetails?.phone}`}
            textStyle={[typography.DMSansMedium14]}
          />
          <CommonText
            message={`${strings.dob}: ${userDetails?.birthDate}`}
            textStyle={[typography.DMSansMedium14]}
          />
          <CommonText
            message={`${strings.height}: ${userDetails?.height}`}
            textStyle={[typography.DMSansMedium14]}
          />
          <CommonText
            message={`${strings.weight}: ${userDetails?.weight}`}
            textStyle={[typography.DMSansMedium14]}
          />
          <CommonText
            message={`${strings.education}: ${userDetails?.university}`}
            textStyle={[typography.DMSansMedium14]}
          />
        </View>

        <View style={styles.userDetailsView}>
          <CommonText
            message={strings.professionalInformation}
            textStyle={[typography.DMSansSemiBold16, styles.title]}
          />
          <CommonText
            message={`${strings.companyName}: ${userDetails?.company?.name}`}
            textStyle={[typography.DMSansMedium14]}
          />
          <CommonText
            message={`${strings.department}: ${userDetails?.company?.department}`}
            textStyle={[typography.DMSansMedium14]}
          />
          <CommonText
            message={`${strings.jobType}: ${userDetails?.company?.title}`}
            textStyle={[typography.DMSansMedium14]}
          />
          <CommonText
            message={`${strings.address}: ${userDetails?.company?.address?.country}`}
            textStyle={[typography.DMSansMedium14]}
          />
        </View>
      </View>
    </SafeAreaContainer>
  );
};

export default UserDetailScreen;
