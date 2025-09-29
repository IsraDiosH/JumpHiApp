import React, { Component } from 'react';
import { ActivityIndicator } from 'react-native';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';

const LoadingView = () => {

    const theme = useTheme();
    
    return (
        <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
            <ActivityIndicator size={'large'} color={'#F93A1E'}  />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default LoadingView;
