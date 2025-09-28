import {
  View,
  Text,
  Button,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableWithoutFeedback,
  RefreshControl,
} from 'react-native'
import { Link } from 'expo-router'

import request, { get } from '@/utils/request'

import Loading from '@/components/Loading'
import NetworkError from '@/components/NetworkError'
import useFetchData from '@/hooks/useFetchData'
import { Image } from 'expo-image'

import Slides from '@/components/(tabs)/index/Slides'
import CoursesList from '@/components/(tabs)/index/CoursesList'

export default function Index() {
  const url = '/'
  const { data, loading, error, refreshing, onReload, onRefresh } = useFetchData(url)

  const { recommendedCourses, likesCourses, introductoryCourses } = data

  if (loading) return <Loading />
  if (error) <NetworkError onReload={onReload} />

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={'#1f99b0'} />
      }
    >
      {/*  推荐课程*/}
      <Slides courses={recommendedCourses} />
      <CoursesList courses={likesCourses} title="推荐课程" />
      <CoursesList courses={introductoryCourses} title="入门视频课程" />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
})
