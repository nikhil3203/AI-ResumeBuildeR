



package com.resume.backend.config;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.resume.backend.security.JwtFilter;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtFilter jwtFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config)
            throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            // 1. CSRF disable karein (kyunki hum stateless JWT use kar rahe hain)
            .csrf(csrf -> csrf.disable())

            // 2. Niche banaye gaye corsConfigurationSource Bean ko link karein
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))

            // 3. Session Management ko STATELESS rakhein
            .sessionManagement(session ->
                    session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

            // 4. URL Endpoints ke Rules config karein
            .authorizeHttpRequests(auth -> auth
                    // Saari pre-flight OPTIONS requests ko bypass/allow karein
                    .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
                    
                    // Auth endpoints ko permitAll karein (Dono patterns include kar diye hain taaki safe rahe)
                    .requestMatchers("/api/v1/auth/**").permitAll()
                    .requestMatchers("/api/auth/**").permitAll()
                    
                    // Resume endpoints ko bhi permitAll karein taaki bina login ke bhi resume generate ho sake
                    .requestMatchers("/api/v1/resume/**").permitAll()
                    
                    // Baaki saare private routes ke liye authentication mandatory hai
                    .anyRequest().authenticated());

        // 5. Spring ke default UsernamePasswordAuthenticationFilter se pehle apna custom JwtFilter lagayein
        http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        // Frontend URL ko origin allow karein
        configuration.setAllowedOrigins(List.of("https://ai-resume-builde-r.vercel.app"));
        configuration.setAllowedOriginPatterns(List.of("*"));

        // Saare required HTTP methods allow karein
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        // Saare headers (Authorization, Content-Type, etc.) allow karne ke liye "*" use karein
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setExposedHeaders(List.of("Authorization"));

        // Cookies aur Auth headers allow karne ke liye ise true rakhein
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        // Saare URL paths par is configuration ko apply karein
        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}
