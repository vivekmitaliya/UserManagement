import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch } from "react-redux";
import SafeAreaContainer from "../../components/SafeAreaContainer";
import CommonText from "../../components/CommonText";
import UserModal, {
  UserModalInitialValues,
  UserModalPayload,
} from "../../components/UserModal";
import CustomButton from "../../components/CustomButton";
import styles from "./styles";
import { colors } from "../../utils/colors";
import { strings } from "../../utils/strings";
import { typography } from "../../utils/typography";
import { callOnGet, callOnPost, callOnPut } from "../../config/Axios";
import { UPDATE_USER, USER_ADD, USER_LIST } from "../../config/Axios/apis";
import { verticalScale } from "../../utils/responsiveSize";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/RootStackParamList";
import { useNavigation } from "@react-navigation/native";
import { resetUserState } from "../../slice/userSlice";

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "HomeScreen"
>;

type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
};

const LIMIT = 10;

const HomeScreen = () => {
  const [loading, setLoading] = useState(false);
  const [userList, setUserList] = useState<User[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const skipRef = useRef(0);
  const loadingRef = useRef(false);
  const dispatch = useDispatch();
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const [userModalVisible, setUserModalVisible] = useState(false);
  const [userModalInitialValues, setUserModalInitialValues] =
    useState<UserModalInitialValues | null>(null);

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMore) return;

    const currentSkip = skipRef.current;
    loadingRef.current = true;
    setLoading(true);

    try {
      const response = await dispatch(
        callOnGet(USER_LIST(LIMIT, currentSkip)) as any,
      );
      const users: User[] = response?.data?.users ?? [];
      const total: number = response?.data?.total ?? 0;

      if (users?.length > 0) {
        setUserList((prev) => [...prev, ...users]);
        skipRef.current = currentSkip + users?.length;
      }

      if (users?.length === 0 || skipRef?.current >= total) {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [dispatch, hasMore]);

  const resetAndReload = useCallback(async () => {
    setUserList([]);
    skipRef.current = 0;
    setHasMore(true);
    loadingRef.current = false;
    await loadMore();
  }, [loadMore]);

  useEffect(() => {
    loadMore();
  }, []);

  const openAddUser = () => {
    setUserModalInitialValues(null);
    setUserModalVisible(true);
  };

  const openEditUser = (user: User) => {
    setUserModalInitialValues({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    });
    setUserModalVisible(true);
  };

  const handleUserSubmit = useCallback(
    async (payload: UserModalPayload) => {
      if (payload.mode === "add") {
        const response = await dispatch(
          callOnPost(
            USER_ADD,
            JSON.stringify({
              firstName: payload.firstName,
              lastName: payload.lastName,
              email: payload.email,
            }),
          ) as any,
        );

        if (response?.type !== strings.success) {
          throw new Error(strings.somethingWentWrong);
        }

        await resetAndReload();
        return;
      }

      const response = await dispatch(
        callOnPut(
          UPDATE_USER(payload.id),
          JSON.stringify({
            firstName: payload.firstName,
            lastName: payload.lastName,
            email: payload.email,
          }),
        ) as any,
      );

      if (response?.type !== strings.success) {
        throw new Error(strings.somethingWentWrong);
      }

      setUserList((prev) =>
        prev.map((u) =>
          u.id === payload.id
            ? {
                ...u,
                firstName: payload.firstName,
                lastName: payload.lastName,
                email: payload.email,
              }
            : u,
        ),
      );
    },
    [dispatch, resetAndReload],
  );

  const renderItem = ({ item }: { item: User }) => (
    <View style={styles.userListItem}>
      <TouchableOpacity
        activeOpacity={0.6}
        style={{ flexDirection: "row", flex: 1, gap: verticalScale(8) }}
        onPress={() => {
          navigation.navigate("UserDetailScreen", { data: item });
        }}
      >
        <Image
          source={{ uri: item?.image }}
          resizeMode="cover"
          style={styles.userImg}
        />

        <View style={styles.userInfoCol}>
          <CommonText
            message={`${item?.firstName} ${item?.lastName}`}
            textStyle={[typography.DMSansSemiBold16]}
          />
          <CommonText
            message={item?.email}
            textStyle={[typography.DMSansMedium14, { color: colors.gray }]}
          />
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.editBtn}
        onPress={() => openEditUser(item)}
      >
        <CommonText
          message={strings.editUser}
          textStyle={[typography.DMSansMedium12]}
        />
      </TouchableOpacity>
    </View>
  );

  const renderFooter = () => {
    if (!loading) return null;
    return <ActivityIndicator style={{ margin: 16 }} />;
  };

  return (
    <SafeAreaContainer backgroundColor={colors.white}>
      <View style={styles.mainView}>
        <View style={styles.headerRow}>
          <CommonText
            message={strings.userList}
            textStyle={[typography.DMSansBold30]}
          />

          <View style={styles.headerActions}>
            <CustomButton
              title={strings.logout}
              titleStyle={[
                typography.DMSansSemiBold14,
                { color: colors.white },
              ]}
              buttonStyle={styles.logoutBtn}
              onPress={() => dispatch(resetUserState())}
            />

            <CustomButton
              title={strings.addUser}
              titleStyle={[
                typography.DMSansSemiBold14,
                { color: colors.white },
              ]}
              buttonStyle={styles.addUserBtn}
              onPress={openAddUser}
            />
          </View>
        </View>

        <FlatList
          data={userList}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          onEndReached={loadMore}
          onEndReachedThreshold={0.3}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={renderFooter}
        />
      </View>

      <UserModal
        visible={userModalVisible}
        initialValues={userModalInitialValues}
        onClose={() => setUserModalVisible(false)}
        onSubmit={handleUserSubmit}
      />
    </SafeAreaContainer>
  );
};

export default HomeScreen;
