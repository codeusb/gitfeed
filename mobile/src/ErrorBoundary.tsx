import React, { Component, ErrorInfo, ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { AlertTriangle } from 'lucide-react-native';
import { SHARED_TOKENS, APPLE_RADII } from './theme/tokens';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('ErrorBoundary caught error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <AlertTriangle size={48} color={SHARED_TOKENS.theme.light.statusWarning} style={{ marginBottom: 16 }} />
          <Text style={styles.title}>GitFeed 运行遇到轻微异常</Text>
          <Text style={styles.subtitle}>已自动拦截异常并保护数据，点击下方按钮即可恢复：</Text>
          <ScrollView style={styles.errorBox}>
            <Text style={styles.errorText}>
              {this.state.error ? this.state.error.toString() : '未知错误'}
            </Text>
          </ScrollView>
          <TouchableOpacity style={styles.btn} onPress={this.handleReload} activeOpacity={0.8}>
            <Text style={styles.btnText}>重新加载应用</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SHARED_TOKENS.theme.light.bgPage,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  icon: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: SHARED_TOKENS.theme.light.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: SHARED_TOKENS.theme.light.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 18,
  },
  errorBox: {
    maxHeight: 140,
    width: '100%',
    backgroundColor: SHARED_TOKENS.theme.light.bgCard,
    borderRadius: APPLE_RADII.md,
    borderWidth: 1,
    borderColor: SHARED_TOKENS.theme.light.borderSubtle,
    padding: 12,
    marginBottom: 20,
  },
  errorText: {
    color: SHARED_TOKENS.theme.light.statusError,
    fontFamily: 'monospace',
    fontSize: 11,
    lineHeight: 16,
  },
  btn: {
    backgroundColor: SHARED_TOKENS.palettes.monochrome.light.primary,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: APPLE_RADII.capsule,
  },
  btnText: {
    color: SHARED_TOKENS.palettes.monochrome.light.contrast,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
