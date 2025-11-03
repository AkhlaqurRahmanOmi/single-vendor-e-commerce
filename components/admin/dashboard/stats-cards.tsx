'use client';

import React, { useEffect, useState } from 'react';
import { DollarSign, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { StatCard, StatCardSkeleton } from '@/components/admin/ui/stat-card';
import { StatsCardsProps } from '@/lib/types/admin';

/**
 * Responsive grid layout for statistics cards with animated counters
 * Handles different screen sizes: 1x4 mobile, 2x2 tablet, 4x1 desktop
 */
export function StatsCards({ data, isLoading = false }: StatsCardsProps) {
  const [animatedValues, setAnimatedValues] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    totalCustomers: 0,
  });

  // Animate counters when data changes
  useEffect(() => {
    if (!isLoading && data) {
      const duration = 1000; // 1 second animation
      const steps = 60; // 60fps
      const stepDuration = duration / steps;

      const startValues = { ...animatedValues };
      const targetValues = {
        totalRevenue: data.totalRevenue.value,
        totalOrders: data.totalOrders.value,
        averageOrderValue: data.averageOrderValue.value,
        totalCustomers: data.totalCustomers.value,
      };

      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easeOutProgress = 1 - Math.pow(1 - progress, 3); // Ease-out cubic

        setAnimatedValues({
          totalRevenue: startValues.totalRevenue + (targetValues.totalRevenue - startValues.totalRevenue) * easeOutProgress,
          totalOrders: startValues.totalOrders + (targetValues.totalOrders - startValues.totalOrders) * easeOutProgress,
          averageOrderValue: startValues.averageOrderValue + (targetValues.averageOrderValue - startValues.averageOrderValue) * easeOutProgress,
          totalCustomers: startValues.totalCustomers + (targetValues.totalCustomers - startValues.totalCustomers) * easeOutProgress,
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setAnimatedValues(targetValues);
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [data, isLoading]);

  // Show loading skeletons
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="animate-fade-in"
            style={{
              animationDelay: `${index * 100}ms`,
              animationFillMode: 'both',
            }}
          >
            <StatCardSkeleton />
          </div>
        ))}
      </div>
    );
  }

  if (!data) {
    return null;
  }

  const statsConfig = [
    {
      title: 'Total Revenue',
      value: animatedValues.totalRevenue,
      change: data.totalRevenue.change,
      period: data.totalRevenue.period,
      icon: DollarSign,
      format: 'currency' as const,
    },
    {
      title: 'Total Orders',
      value: animatedValues.totalOrders,
      change: data.totalOrders.change,
      period: data.totalOrders.period,
      icon: ShoppingCart,
      format: 'number' as const,
    },
    {
      title: 'Average Order Value',
      value: animatedValues.averageOrderValue,
      change: data.averageOrderValue.change,
      period: data.averageOrderValue.period,
      icon: TrendingUp,
      format: 'currency' as const,
    },
    {
      title: 'Total Customers',
      value: animatedValues.totalCustomers,
      change: data.totalCustomers.change,
      period: data.totalCustomers.period,
      icon: Users,
      format: 'number' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsConfig.map((stat, index) => (
        <div
          key={stat.title}
          className="animate-fade-in"
          style={{
            animationDelay: `${index * 150}ms`,
            animationFillMode: 'both',
          }}
        >
          <StatCard
            title={stat.title}
            value={stat.value}
            change={stat.change}
            period={stat.period}
            icon={stat.icon}
            format={stat.format}
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Loading state for StatsCards with staggered animations
 */
export function StatsCardsLoading() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="animate-fade-in"
          style={{
            animationDelay: `${index * 100}ms`,
            animationFillMode: 'both',
          }}
        >
          <StatCardSkeleton />
        </div>
      ))}
    </div>
  );
}