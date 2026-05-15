---
title: "EKF for UAV Navigation in Turbulent Environments"
date: "2024-03-20"
tags: [Sensor-Fusion, Robotics, UAV]
---

## Problem Statement

Stable hovering in turbulent environments requires fusing data from multiple sensors with different noise characteristics and update rates.

## Sensor Suite

| Sensor | Rate | Noise σ | Drift |
|--------|------|---------|-------|
| IMU (accelerometer) | 1 kHz | 0.05 m/s² | N/A |
| IMU (gyroscope) | 1 kHz | 0.01 rad/s | N/A |
| GPS | 10 Hz | 1.5 m | N/A |
| Barometer | 25 Hz | 0.5 m | Slow |

## Extended Kalman Filter Design

The EKF maintains a 16-dimensional state vector:

```
x = [position(3), velocity(3), quaternion(4), 
     gyro_bias(3), accel_bias(3)]
```

### Prediction Step (IMU at 1 kHz)

```python
def predict(state, imu_reading, dt):
    # Integrate IMU measurements
    accel = imu_reading.accel - state.accel_bias
    gyro = imu_reading.gyro - state.gyro_bias
    
    # Update orientation using quaternion kinematics
    state.quaternion = integrate_quaternion(
        state.quaternion, gyro, dt
    )
    
    # Update velocity and position
    state.velocity += rotate(state.quaternion, accel) * dt
    state.position += state.velocity * dt
    return state
```

### Correction Step (GPS at 10 Hz)

```python
def correct_gps(state, gps_reading):
    innovation = gps_reading.position - state.position
    kalman_gain = state.covariance @ H.T @ (H @ state.covariance @ H.T + R).inv()
    state.position += kalman_gain @ innovation
    state.covariance = (I - kalman_gain @ H) @ state.covariance
```

## Results

In field tests with wind gusts up to 15 m/s:

- **Position drift**: < 0.3 m (vs 2.1 m with GPS-only)
- **Heading error**: < 2° (vs 15°)
- **Recovery time after gust**: 0.8 s (vs 3.2 s)

## Conclusion

The multi-rate EKF architecture provides robust state estimation even in challenging environmental conditions, enabling stable autonomous operations where single-sensor approaches fail.
