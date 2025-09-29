import React, { FunctionComponent } from "react";
import { StyleSheet, View } from "react-native";
import AnimatedProgressBar from "./AnimatedProgressBar";
import type { StepperGlobalProps } from "../../../infrastructure/interfaces/components/global/StepperGlobal";

const StepperGlobal: FunctionComponent<StepperGlobalProps> = ({ steps, totalScreens, currentStep }) => {

    const stepsArray = Array.from({ length: steps });
    const totalPerStep = totalScreens / steps;

    return (
        <View style={styles.container}>
            {
                stepsArray.map((_, i) => {
                    let progress: number = 0;
                    let currentIteration: number = i + 1;
                    let rightLimit: number = currentIteration * totalPerStep;
                    let leftLimit: number = (currentIteration - 1) * totalPerStep + 1;

                    console.log(
                        'iteracion', currentIteration, 'actual: ', currentStep, '  limite izquierdo: ', leftLimit, '  limite derecho: ', rightLimit
                    );

                    //calcularProgreso
                    if (leftLimit > currentStep) {
                        progress = 0;
                    } else if (currentStep > rightLimit) {
                        progress = 100;
                    } else {
                        progress = ((currentStep - leftLimit + 1) / totalPerStep) * 100
                    }

                    return (
                        <View
                            key={i}
                            style={{
                                width: '100%',
                                height: 40,
                                justifyContent: 'center',
                                alignItems: 'center',
                                flex: 1,
                            }}>
                            <AnimatedProgressBar
                                progressExpect={progress}
                                width={'90%'}
                                height={10}
                                colorsProgress={['#F06F49', '#F06F49', '#F06F49']}
                                backgroundColor={'#E0E0E0'}
                                animationDelay={i * 1000}
                            />
                        </View>
                    );
                })
            }
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: 70,
    }
});

export default StepperGlobal;
