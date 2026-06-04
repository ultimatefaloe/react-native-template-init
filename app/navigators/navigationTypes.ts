import { ComponentProps } from "react"
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs"
import {
  CompositeScreenProps,
  NavigationContainer,
  NavigatorScreenParams,
} from "@react-navigation/native"
import { NativeStackScreenProps } from "@react-navigation/native-stack"

// Demo Tab Navigator types
export type HomeScreenParamList = {
  Home: undefined
}

// App Stack Navigator types
export type AppStackParamList = {
  Login: undefined
  Home: NavigatorScreenParams<HomeScreenParamList>
}

export type AppStackScreenProps<T extends keyof AppStackParamList> = NativeStackScreenProps<
  AppStackParamList,
  T
>

export type HomeScreenProps<T extends keyof HomeScreenParamList> = CompositeScreenProps<
  BottomTabScreenProps<HomeScreenParamList, T>,
  AppStackScreenProps<keyof AppStackParamList>
>

export interface NavigationProps extends Partial<
  ComponentProps<typeof NavigationContainer<AppStackParamList>>
> {}


export type DashboardScreenParamList = {
  Dashboard: undefined
  Products: undefined
  POS: undefined
  Inventory: undefined
  More: undefined
}

export type DashboardScreenProps<T extends keyof DashboardScreenParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<DashboardScreenParamList, T>,
    AppStackScreenProps<keyof AppStackParamList>
  >