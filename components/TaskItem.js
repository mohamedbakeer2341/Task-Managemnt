import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Animated,
} from "react-native";
import DeleteConfirmModal from "./DeleteConfirmModal";

export default function TaskItem({ task, onToggle, onDelete }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  // Animation value for delete action
  const fadeAnim = React.useRef(new Animated.Value(1)).current;

  // Handle delete button press - show modal
  const handleDeletePress = () => {
    setShowDeleteModal(true);
  };

  // Handle confirmed delete with animation
  const handleConfirmDelete = () => {
    setShowDeleteModal(false);
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      onDelete(task.id);
    });
  };

  // Handle cancel delete
  const handleCancelDelete = () => {
    setShowDeleteModal(false);
  };

  return (
    <>
      <Animated.View
        style={[
          styles.container,
          { opacity: fadeAnim },
          task.completed && styles.completedContainer,
        ]}
      >
        <TouchableOpacity
          style={styles.taskContent}
          onPress={() => onToggle(task.id)}
          activeOpacity={0.7}
        >
          <View style={styles.checkboxContainer}>
            <View
              style={[
                styles.checkbox,
                task.completed && styles.checkboxChecked,
              ]}
            >
              {task.completed && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </View>
          <Text
            style={[
              styles.taskText,
              task.completed && styles.taskTextCompleted,
            ]}
          >
            {task.text}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDeletePress}
          activeOpacity={0.7}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </Animated.View>

      <DeleteConfirmModal
        visible={showDeleteModal}
        taskText={task.text}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  completedContainer: {
    backgroundColor: "#f0f0f0",
    opacity: 0.8,
  },
  taskContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#6200ee",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  checkboxChecked: {
    backgroundColor: "#6200ee",
  },
  checkmark: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: "#333333",
  },
  taskTextCompleted: {
    textDecorationLine: "line-through",
    color: "#999999",
  },
  deleteButton: {
    backgroundColor: "#ff5252",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 8,
  },
  deleteButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});
